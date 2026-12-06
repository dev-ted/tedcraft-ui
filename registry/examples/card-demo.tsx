import { Badge } from "@/registry/tedcraft/badge/badge"
import { Button } from "@/registry/tedcraft/button/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/tedcraft/card/card"
import { Field, FieldLabel } from "@/registry/tedcraft/field/field"
import { Input } from "@/registry/tedcraft/input/input"

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>
          <h3>Invite your team</h3>
        </CardTitle>
        <CardDescription>They get access to every project in this workspace.</CardDescription>
        <CardAction>
          <Badge variant="secondary">3 seats left</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Field name="invite-email">
          <FieldLabel>Email</FieldLabel>
          <Input type="email" placeholder="name@example.com" />
        </Field>
      </CardContent>
      <CardFooter className="justify-end">
        <Button variant="ghost">Cancel</Button>
        <Button>Send invite</Button>
      </CardFooter>
    </Card>
  )
}
