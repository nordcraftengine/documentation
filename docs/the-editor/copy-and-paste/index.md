---
title: Copy and paste
description: Copy pages, components, elements, formulas, workflows and APIs between projects and branches, together with the items they depend on.
---

# Copy and paste

You can copy and paste pages, components, elements, formulas, workflows and APIs within a project, and between projects and branches. When you copy something, Nordcraft also copies the items it depends on, such as the components it uses or the variables its formulas read. When you paste into a place where some of those items are missing, Nordcraft asks whether to paste them too.

## What you can copy

- **Pages, components, project formulas and custom actions**: Right-click an item in the [project sidebar](/the-editor/project-sidebar) and select **Copy**. You can also press [kbd]Cmd/Ctrl[kbd] + [kbd]C[kbd] with no element selected to copy the page or component that is open
- **Elements**: Select an element in the [element tree](/the-editor/element-tree) or on the canvas and press [kbd]Cmd/Ctrl[kbd] + [kbd]C[kbd], or use the context menu. The element is copied together with all elements inside it
- **Formulas, workflows and APIs**: Use the context menu of a formula, workflow or API in the [data panel](/the-editor/data-panel) to copy it

To paste, go to the project, branch, page or component you want to paste into and press [kbd]Cmd/Ctrl[kbd] + [kbd]V[kbd].

## Dependencies

Dependencies are the items that what you copy needs to work. Nordcraft collects two kinds of dependencies.

**Project items**:

- Components used by the copied items, including components that provide [contexts](/contexts/overview) they subscribe to
- [Project formulas](/formulas/project-formulas)
- [Custom actions](/actions/overview)
- [Services](/connecting-data/services) that the copied APIs are connected to

Nordcraft follows dependencies all the way down. For example, when you copy a component that uses a `Button` component, and `Button` uses a project formula, the formula is included too.

**Component and page items**, when you copy elements, formulas, workflows or APIs:

- Variables, formulas, workflows and APIs
- Attributes and events
- Context subscriptions

For example, when you copy a workflow that sets a variable and calls another workflow, the variable and the other workflow are copied with it.

::: info
Items from installed [packages](/packages/overview) are not copied. Install the same package in the project you paste into.
:::

## Paste dialog

When everything the pasted items use already exists in the place you paste into, Nordcraft pastes them straight away. When some items are missing, the **Paste** dialog opens.

The dialog tells you how many items the pasted content uses that are not in the project, component or page you paste into. It lists these items, grouped under **Project** and **This component** or **This page**, with the type and name of each item.

Use the **Paste** dropdown to choose what to paste:

- **With dependencies**: The first option, for example _The component and the formulas and actions it uses_, pastes the items together with the listed items
- **Without dependencies**: The second option, for example _Only the component_, pastes only the items you copied

Click [kbd]Paste[kbd] to paste, or click [kbd]Cancel[kbd] to stop. Closing the dialog also cancels the paste.

::: warning
When you paste without dependencies, references to items that don't exist where you paste stay broken. Check the [issues panel](/the-editor/issues-panel) after pasting and add or replace the missing items.
:::

## Existing items and name conflicts

Nordcraft compares each dependency with the items that already exist where you paste:

- **Identical items are reused**: When an item with the same name and the same content already exists, Nordcraft uses it and does not paste a second one
- **Different items with the same name are added as copies**: When an item with the same name exists but its content is different, the pasted item is added under a new name. The dialog shows this next to the item, for example _added as Copy of Button, the name is taken_
- **References are updated**: The pasted items that use a renamed item are updated to use the new name

The new name gets a prefix:

- `Copy of ` for components, services, and the variables, formulas, workflows and APIs of a component or page, for example `Copy of Button`
- `copy_of_` for project formulas and custom actions, for example `copy_of_slugify`

The items you copied are always pasted. When their name is already taken, they get the same prefix.

Attributes, events and context subscriptions are never renamed:

- **Attributes and events** are matched by name. When the component already has an attribute or event with that name, it is kept as it is. Otherwise, it is added
- **Context subscriptions** are added, or merged with the existing subscription to the same provider

::: info
An identical item that uses a renamed item is pasted as a copy too, so it can use the renamed item without changing the existing one.
:::
