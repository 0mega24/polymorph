# polymorph Makefile. `make` or `make help` lists the targets. Each target wraps a pnpm script.

SHELL := bash
.SHELLFLAGS := -euo pipefail -c
.DELETE_ON_ERROR:
.DEFAULT_GOAL := help
.SUFFIXES:
MAKEFLAGS += --warn-undefined-variables --no-builtin-rules --no-print-directory

# Every build and test runs at low CPU and IO priority, so the desktop stays usable while
# worktrees build. LOWPRIO=0 turns it off; it is off by default when the goal is `bench`.
LOWPRIO ?= $(if $(filter bench,$(MAKECMDGOALS)),0,1)
ifeq ($(LOWPRIO),1)
$(shell renice -n 19 -p $$PPID >/dev/null 2>&1; ionice -c 3 -p $$PPID >/dev/null 2>&1)
endif
# Use the dev shell when not in it already.
IN_NIX_SHELL ?=
ifeq ($(IN_NIX_SHELL),)
DEV ?= nix develop -c
else
DEV ?=
endif

ARGS ?=

# Goals are read as one sentence: `make check full` runs check-full, `make fmt check` runs fmt-check. By default make
# runs each word as its own target (fmt, then check). So with two or more goals on the command line this branch
# defines no real target: the first word runs the joined target in a sub-make and the other words do nothing. The
# real targets sit in the else branch (to the end of the file), so no recipe is overridden. Sub-makes
# (MAKELEVEL > 0) take several goals as usual. The joined names (check-full) keep working as single goals.
empty :=
space := $(empty) $(empty)
SENTENCE := $(subst $(space),-,$(strip $(MAKECMDGOALS)))
SENTENCES := $(shell sed -n 's/^\([a-z0-9]*-[a-z0-9-]*\):.*/\1/p' $(firstword $(MAKEFILE_LIST)))
ifeq ($(MAKELEVEL):$(if $(word 2,$(MAKECMDGOALS)),many),0:many)
ifeq ($(filter $(SENTENCE),$(SENTENCES)),)
$(error unknown sentence "make $(MAKECMDGOALS)". Valid sentences: $(foreach s,$(SENTENCES),'make $(subst -, ,$(s))'))
endif
.PHONY: $(MAKECMDGOALS)
$(firstword $(MAKECMDGOALS)):
	+@$(MAKE) $(SENTENCE)
$(filter-out $(firstword $(MAKECMDGOALS)),$(MAKECMDGOALS)):
	@:
else

.PHONY: help
help: ## Show this help
	@awk 'BEGIN {FS = ":.*?## "; printf "Usage: make <words> [VAR=value]   (joined names such as check-full work too)\n"} \
	  /^##@/ {printf "\n\033[1m%s\033[0m\n", substr($$0, 5)} \
	  /^[a-zA-Z0-9_.-]+:.*?## / {name = $$1; gsub("-", " ", name); printf "  \033[36m%-14s\033[0m %s\n", name, $$2}' $(MAKEFILE_LIST)

# Install again only when the lockfile changes.
node_modules/.modules.yaml: pnpm-lock.yaml
	$(DEV) pnpm install --frozen-lockfile
	touch $@

##@ Build
.PHONY: build run clean
build: node_modules/.modules.yaml ## Build the package (tsc + CSS) to packages/polymorph/dist
	$(DEV) pnpm build

run: node_modules/.modules.yaml ## Start Storybook (dev mode)
	$(DEV) pnpm storybook $(ARGS)

clean: ## Remove build and test output
	rm -rf packages/polymorph/dist apps/docs/storybook-static tools/bundle/report \
	  tools/bench/results tools/bench/report tools/bench/dist-bench tools/bench/dist-profile tools/bench/dist-profile-ssr \
	  packages/polymorph/coverage e2e/test-results e2e/playwright-report

##@ Quality
.PHONY: fmt fmt-check lint typecheck
fmt: node_modules/.modules.yaml ## Format files
	$(DEV) pnpm exec oxfmt

fmt-check: node_modules/.modules.yaml ## Fail if a file needs formatting
	$(DEV) pnpm exec oxfmt --check

lint: node_modules/.modules.yaml ## oxfmt check, oxlint, the class lint (pnpm lint) and typos
	$(DEV) pnpm lint
	$(DEV) typos

typecheck: node_modules/.modules.yaml ## tsc in every workspace package
	$(DEV) pnpm typecheck

##@ Tests
.PHONY: test fuzz sandbox bundle bench package knip smoke storybook e2e e2e-run sweep test-make mutants
test: node_modules/.modules.yaml ## Unit tests with coverage (vitest)
	$(DEV) pnpm test

# The PR lane (make test) runs the property tests with seed 42 and 100 runs; this runs many more, new seed each time.
fuzz: node_modules/.modules.yaml ## Property tests (fast-check): 20000 runs, random seed
	FC_RUNS=$${FC_RUNS:-20000} FC_SEED=$${FC_SEED:-random} $(DEV) pnpm --filter @omega24/polymorph exec vitest run property

# Incremental: a second run tests only the mutants in changed code or tests (reports/stryker-incremental.json).
mutants: node_modules/.modules.yaml ## Mutation testing (StrykerJS); the first full run takes about 20 min
	$(DEV) pnpm mutants

sandbox: node_modules/.modules.yaml ## Build the sandbox app (it imports the package source)
	$(DEV) pnpm --filter sandbox build

bundle: build ## Tree-shaking and size budget per entry
	$(DEV) pnpm bundle

# taskset pins the CPUs: the user systemd on dev-02 has no cpuset controller, so AllowedCPUs alone does nothing.
bench: build ## Benchmarks (size, SSR, browser, memory, profiles) in a capped CPU scope; report in tools/bench/report
	systemd-run --user --scope -q -p CPUQuota=400% taskset -c 28-31 $(DEV) pnpm --filter bench bench

# Packing runs the prepare script (tsc into dist/), also in `attw --pack`. check:package packs with scripts off,
# so build stays the one writer of dist/ while bundle reads it in parallel.
package: build ## publint and are-the-types-wrong on the package
	$(DEV) pnpm check:package

knip: node_modules/.modules.yaml ## Unused files, exports and dependencies
	$(DEV) pnpm knip

smoke: build ## Install the package into fresh Vite and Next.js apps
	$(DEV) pnpm smoke

storybook: node_modules/.modules.yaml ## Build the static Storybook that the browser tests load
	$(DEV) pnpm build-storybook

e2e: storybook ## Build Storybook, then the Playwright device matrix and presets
	$(MAKE) e2e-run

# CI builds Storybook once and runs this in each shard, e.g. ARGS=--shard=1/4.
e2e-run: node_modules/.modules.yaml ## The browser tests on the current Storybook build (ARGS= for Playwright)
	$(DEV) pnpm --filter e2e test $(ARGS)

sweep: storybook ## Build Storybook, then every story at every 40px from 320 to 3840
	SWEEP=1 $(MAKE) e2e-run

test-make: ## The sentence goals of this Makefile (dry runs, seconds)
	tools/make-sentences.test.sh

##@ Docs
.PHONY: docs screenshots pictures readme
docs: bundle ## Regenerate packages/polymorph/src/components/_index.md from the bundle sizes
	$(DEV) pnpm inventory

readme: bundle ## Rewrite the generated blocks of README.md
	$(DEV) pnpm --filter @omega24/polymorph exec vitest run --coverage --coverage.reporter=json-summary --reporter=json --outputFile=coverage/tests.json
	$(DEV) node tools/ci/readme.ts
	$(DEV) pnpm exec oxfmt README.md

# CI is the reference: another machine's fonts draw text differently. A failed Pictures job uploads what it saw.
pictures: ## Copy the changed component pictures from this branch's last CI run to e2e/pictures (then look at the diff)
	dir="$$(mktemp -d)"; branch="$$(git branch --show-current)"; \
	run="$$(gh run list --workflow ci.yml --branch "$$branch" --limit 1 --json databaseId --jq '.[0].databaseId')"; \
	gh run download "$$run" --name playwright-pictures --dir "$$dir"; \
	find "$$dir" -name '*-actual.png' | while read -r file; do \
	  cp "$$file" "e2e/pictures/$$(basename "$$file" -actual.png).png"; \
	done

# Delete first, so the folder holds exactly the images in SHOTS (e2e/screenshots.spec.ts), no leftovers.
screenshots: storybook ## Build Storybook, then write the README images to docs/images/
	rm -f docs/images/*.png docs/images/*.webp
	SCREENSHOTS=1 $(MAKE) e2e-run

##@ Measure
# Each piece runs alone, so its number is its cost; bundle and package include their build.
TIMED ?= fmt-check lint typecheck test sandbox build bundle package knip
.PHONY: times ci-times
times: node_modules/.modules.yaml ## Time each check piece alone (TIMED=...)
	@for t in $(TIMED); do s=$$SECONDS; $(MAKE) -s $$t >/dev/null 2>&1 || { echo "$$t failed: run make $$t"; exit 1; }; \
	  echo "$$((SECONDS - s)) s  $$t"; done

ci-times: node_modules/.modules.yaml ## CI job times from gh; ARGS="e2e|weights ..." for Playwright reports
	$(DEV) node tools/ci/times.ts $(or $(ARGS),gh)

##@ Audit
.PHONY: audit
audit: node_modules/.modules.yaml ## Advisories: moderate and above in shipped dependencies, high and above in all
	$(DEV) pnpm audit --prod --audit-level moderate
	$(DEV) pnpm audit --audit-level high

##@ Aggregate
# quick runs first and fails before the slow checks. The rest run at the same time; bundle and package
# share one build. CI runs the same pnpm scripts, one job each.
.PHONY: quick check check-full fix
quick: fmt-check test-make ## No-build checks

check: node_modules/.modules.yaml ## Merge gate: quick, lint, typecheck, test, sandbox, build, bundle, package, knip
	$(MAKE) quick
	$(MAKE) -j8 --output-sync=target lint typecheck test sandbox bundle package knip

check-full: check ## check plus smoke, e2e and fuzz
	$(MAKE) smoke e2e fuzz

fix: node_modules/.modules.yaml ## Apply every automatic fix
	$(DEV) pnpm format
	@echo "Review the changes with 'git diff' before you commit."

##@ Clearer names (the short names stay)
.PHONY: check-format check-types check-unused test-browsers test-install
check-format: fmt-check ## Same as fmt check
check-types: typecheck ## Same as typecheck
check-unused: knip ## Same as knip
test-browsers: e2e ## Same as e2e: Storybook in real browsers (slow)
test-install: smoke ## Same as smoke

##@ Housekeeping
# git branch -d refuses a branch that another worktree has checked out, so it is safe to try all.
.PHONY: prune
prune: ## Prune worktrees; delete local branches merged into main
	git worktree prune
	current=$$(git branch --show-current); \
	for b in $$(git branch --merged main --format='%(refname:short)'); do \
		if [ "$$b" != main ] && [ "$$b" != "$$current" ]; then \
			echo "delete $$b"; git branch -d "$$b" || true; \
		fi; \
	done

endif # the end of the else branch of the sentence block at the top
