# Coding standards

Read during code review, not during implementation. Only judgement calls belong here: a rule that a linter, a type or a test can check goes there instead. One bullet per rule, with the reason when it is not obvious.

Script names have their own spec in [`CONTRIBUTING.md`](CONTRIBUTING.md).

## Both apps

- No single-character variable names: `index`, not `i`. Library idioms stay (`t` from `useTranslation`, `z` from zod, a generic `T`, `_` for an unused argument).
- Code never nests beyond 3 levels, callbacks included (ESLint `max-depth` counts only blocks). Flatten with early returns (inverted guards) first, then by extracting the nested block into a function. Example: `apps/api/src/item/application/use-cases/create-item.use-case.ts`.
- Names use the terms in [`GLOSSARY.md`](GLOSSARY.md), never the ones it lists under _Avoid_ for the same thing. The profile page is fine, a User called `profile` is not.
- A comment gives a reason or a constraint the code cannot show, not what the next line does. Example: `apps/api/src/app.setup.ts`.
- The apps share no code. The web reaches the API only over HTTP, and a helper both need is copied, so both apps keep the same script names and lint config shape.

## API

- A use-case has one public method, `execute`.
- A port is an `abstract class`, because it is also the injection token. Example: `apps/api/src/item/application/ports/item.repository.ts`.
- Repositories and domain code never throw Nest exceptions. They return `null` or `false`, or throw a domain error, and the use-case picks the HTTP exception. Example: `apps/api/src/item/application/use-cases/update-item.use-case.ts`.
- A use-case that changes a List, its content or its Memberships calls `ActivityRecorder`: `record`, or `notify` when there is no Activity to write. Without it, other Members' screens do not refresh.
- A route under `/lists/:listId` uses `MembershipGuard`, plus `@ListRole('owner')` when only the Owner may call it. An MCP tool that takes a `listId` goes through `AuthorizeMembershipUseCase` (`McpTools.call` does it).
- DTO classes extend `createDto` (`apps/api/src/common/application/dtos/zod-dto.ts`), not `createZodDto`, which emits wrong OpenAPI types for nullable fields. Request schemas are `z.strictObject`.
- Every documented route sets an `operationId`: it names the function in the generated web client.
- The API never returns text translated for the user. The web maps the status or error code to a translation key.
- A new or changed route comes with e2e tests that follow [`docs/api/e2e-convention.md`](docs/api/e2e-convention.md).

## Web

- Text the user sees or a screen reader reads goes through `t()`, `aria-label` included. Keys are nested by slice in `apps/web/src/shared/i18n/locales/pt.ts`, the source of truth.
- Colist API calls use the hooks and functions in `apps/web/src/shared/api/generated`. After an API change, run `bun run gen` in `apps/web` with the API running, instead of editing them. Only better-auth (`apps/web/src/shared/api/auth-client.ts`) and the `/api/events` stream go around them.
- Mutations do not write their own error toast or list refetch: `apps/web/src/shared/api/query-client.ts` does both, and a hook sets `meta.success` or `meta.silent`. A hook does its own refetch only for data that file does not cover (`me`, Connected apps), or when it must wait for fresh lists (`apps/web/src/features/lists/ui/list-form.tsx`).
- A new Item or Category mutation is registered in `apps/web/src/shared/api/offline.ts`, or it fails offline instead of queueing. Its API delete is a no-op when the row is already gone, because queued operations replay.
- An action that deletes, removes or revokes saved data, or leaves a List, asks first, through `apps/web/src/shared/ui/confirm.tsx`.
- An app-wide modal or drawer, opened by components that do not render it, uses `createOverlay` (`apps/web/src/shared/lib/overlay.tsx`). One rendered by the component that opens it does not need it.
- New pure logic gets a `*.spec.ts` next to it. User flows go in `apps/web/e2e`, which finds elements by role, label, placeholder or text, not by test id.

## CI

- GitHub Actions are pinned to a commit SHA, with the version in a trailing comment.
