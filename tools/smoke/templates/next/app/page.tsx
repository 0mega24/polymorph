// A server component rendering the client Checkbox, server-safe components (Card, Badge, Button, Breadcrumb,
// Spinner, NativeSelect, SiteHeader, Separator, AspectRatio, Label, Progress,
// Field, Pane, HeatmapCalendar, StatusBar: no client JS) and using the server-safe preset module.
import {
  AspectRatio,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
  Button,
  Card,
  Checkbox,
  Field,
  FieldDescription,
  FieldLabel,
  fieldProps,
  Label,
  NativeSelect,
  Progress,
  Separator,
  Spinner,
  ThemeScope,
} from "@omega24/polymorph";
import { HeatmapCalendar } from "@omega24/polymorph/charts";
import { decode } from "@omega24/polymorph/preset";
import { SiteHeader } from "@omega24/polymorph/site";
import { Pane, StatusBar, StatusBarChip, StatusBarTab, StatusBarTabs } from "@omega24/polymorph/workspace";

const email = fieldProps("email", { description: true });

export default function Page() {
  return (
    <ThemeScope preset="aOtf7KZr2Cdk">
      <SiteHeader brand="Smoke" menuLabel="Menu" nav={<a href="/docs">Docs</a>} />
      <Card>
        <Badge>New</Badge>
        <Checkbox aria-label="Agree" />
        <Button>Style: {decode("aOtf7KZr2Cdk")?.style}</Button>
        <Breadcrumb aria-label="Breadcrumb">
          <BreadcrumbList>
            <BreadcrumbItem>Home</BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>Docs</BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Spinner />
        <Pane title="Pane" active>
          <HeatmapCalendar label="Activity" weeks={[[{ level: 2, label: "2 on Mon" }, null]]} total="2 in total" />
        </Pane>
        <StatusBar>
          <StatusBarChip>smoke</StatusBarChip>
          <StatusBarTabs aria-label="Sections">
            <StatusBarTab href="/" current>
              home
            </StatusBarTab>
          </StatusBarTabs>
        </StatusBar>
        <NativeSelect aria-label="Size">
          <option>S</option>
        </NativeSelect>
        <Separator />
        <AspectRatio ratio={16 / 9}>Media</AspectRatio>
        <Label htmlFor="name">Name</Label>
        <input id="name" />
        <Progress aria-label="Upload" value={30} />
        <Field>
          <FieldLabel {...email.label}>Email</FieldLabel>
          <input {...email.control} />
          <FieldDescription {...email.description}>Work address</FieldDescription>
        </Field>
      </Card>
    </ThemeScope>
  );
}
