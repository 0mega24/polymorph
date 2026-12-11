import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  toast,
} from "@omega24/polymorph";
import type { ReactElement } from "react";

function ApiKeysSheet(): ReactElement {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">API keys</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>API keys</SheetTitle>
          <SheetDescription>Slides in from the end edge; it flips sides in right-to-left languages.</SheetDescription>
        </SheetHeader>
        <code className="m-4 rounded-md bg-muted p-3 text-sm break-all">atl_live_4f9c…e21b</code>
      </SheetContent>
    </Sheet>
  );
}

function DeleteAccount(): ReactElement {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete account</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete your account?</AlertDialogTitle>
          <AlertDialogDescription>This removes your projects and can’t be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep account</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => {
              toast.error("Account deleted (not really, it's a demo)");
            }}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function DangerZone(): ReactElement {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Account</CardTitle>
        <CardDescription>Confirmations open as a bottom sheet on phones and a dialog on desktop.</CardDescription>
      </CardHeader>
      <CardContent>
        <ButtonGroup>
          <ApiKeysSheet />
          <DeleteAccount />
        </ButtonGroup>
      </CardContent>
    </Card>
  );
}
