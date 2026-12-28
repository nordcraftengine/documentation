---
title: MCP server
description: Connect popular AI tools to Nordcraft so they can help you find projects, review changes, validate files, and make updates.
---

# MCP server

::: info
Looking to connect external tools like Figma, Miro, or your CMS to Nordcraft's built-in AI Assistant? Learn how to set up [Connectors](/connectors) instead.
:::

[Model Context Protocol (MCP)](https://modelcontextprotocol.io/) is an open standard that connects AI assistants and coding tools to other services. With the Nordcraft MCP server, you can ask your AI tool to find your projects, explore branches, review or change files, and check your work.

The connection is hosted by Nordcraft. When you set it up, you sign in to Nordcraft in your browser and choose which permissions to approve. You never need to copy your Nordcraft password or another secret into your AI tool.

## Connect your AI tool

You need an AI tool that supports MCP connections, such as one of the tools listed below. You also need access to the Nordcraft projects and organizations that you want to use.

:::info
All of the setup instructions use the same Nordcraft server address:
https://mcp.nordcraft.com
:::

Many AI tools let you add a server from a settings screen. If yours does, paste the address there. The examples below are only needed when your tool asks you to edit a settings file.

After you add the address, your AI tool will ask you to connect. A browser window opens so you can sign in to Nordcraft, review the requested permissions, and approve access. Once approved, your AI tool can use the connection for future requests.

:::info
You do not need an API key or a manually created access token. Never paste a password, access token, or other secret into your AI tool's settings or a Nordcraft project.
:::

### Claude Code

Run the following command in your terminal:

```bash
claude mcp add --transport http nordcraft https://mcp.nordcraft.com
```

Then authenticate the server:

1. Start Claude Code.
2. Run `/mcp`.
3. Select `nordcraft` and choose **Authenticate**.
4. Sign in to Nordcraft and approve access in the browser.

To use every Nordcraft tool without approving each one, add the following settings to `~/.claude/settings.json`. If the file already has a `permissions.allow` list, add the rule to that list.

```json
{
  "permissions": {
    "allow": ["mcp__nordcraft__*"]
  }
}
```

These settings assume that the server is named `nordcraft`, as in the setup commands on this page.

:::warning
This also allows edits and deletions without asking you first.
:::

### Claude Desktop

Claude Desktop uses a custom connector to connect to MCP servers. Do not add the Nordcraft server to `claude_desktop_config.json`.

1. In Claude Desktop, go to **Customize > Connectors**.
2. Select **+** and then **Add custom connector**.
3. Enter `https://mcp.nordcraft.com` as the server address.
4. Add the connector, select **Connect**, and approve access in the browser.
5. Enable the connector for the conversations where you want to use it.

### Codex

Run the following command in your terminal:

```bash
codex mcp add nordcraft --url https://mcp.nordcraft.com
```

A browser window opens. Sign in to Nordcraft and approve access. If the browser does not open, run:

```bash
codex mcp login nordcraft
```

You can check the connection by running:

```bash
codex mcp list
```

Alternatively, add the following settings to `~/.codex/config.toml` and then run the login command above:

```toml
[mcp_servers.nordcraft]
url = "https://mcp.nordcraft.com"
```

The Codex desktop app and IDE extension use the same configuration.

By default, Codex does not ask before using tools that only read. To stop it from asking for the other tools too, add the last line below to the Nordcraft block in `~/.codex/config.toml`:

```toml
[mcp_servers.nordcraft]
url = "https://mcp.nordcraft.com"
default_tools_approval_mode = "approve"
```

These settings assume that the server is named `nordcraft`, as in the setup commands on this page.

:::warning
This also allows edits and deletions without asking you first.
:::

### VS Code with GitHub Copilot

Open the Command Palette and run **MCP: Open User Configuration**. You can also add the server to a workspace `.vscode/mcp.json` file. Add the following settings:

```json
{
  "servers": {
    "nordcraft": {
      "type": "http",
      "url": "https://mcp.nordcraft.com"
    }
  }
}
```

Start or refresh the Nordcraft server from VS Code. When prompted, trust the server and sign in to Nordcraft in your browser.

### Cursor

Create a global `~/.cursor/mcp.json` file, or a project-specific `.cursor/mcp.json` file, and add the following settings:

```json
{
  "mcpServers": {
    "nordcraft": {
      "url": "https://mcp.nordcraft.com"
    }
  }
}
```

Reload Cursor if necessary, enable the server from **Customize**, and sign in to Nordcraft when Cursor asks you to connect.

### Windsurf

Add the server to Windsurf's `mcp_config.json` file, normally located at `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "nordcraft": {
      "serverUrl": "https://mcp.nordcraft.com"
    }
  }
}
```

Reload Cascade or restart Windsurf. When the server first connects, sign in to Nordcraft and approve access in the browser.

### Zed

In Zed, go to **Settings > AI > MCP Servers**, select **Add Server**, and then select **Add Remote Server**. You can also add the server to your `settings.json` file:

```json
{
  "context_servers": {
    "nordcraft": {
      "url": "https://mcp.nordcraft.com"
    }
  }
}
```

Zed will automatically ask you to sign in to Nordcraft when the server first connects. You do not need to add your Nordcraft login details to the settings.

### OpenCode

Run the following command to add Nordcraft to all of your OpenCode projects:

```bash
opencode mcp add nordcraft --global --url https://mcp.nordcraft.com
```

To connect only the current project, remove `--global` from the command. You can check the connection by running:

```bash
opencode mcp list
```

If OpenCode reports that Nordcraft needs authentication, open OpenCode, run `/mcps`, select `nordcraft`, and sign in to Nordcraft in the browser.

By default, OpenCode uses the tools without asking you first. If you want to be asked, see the [OpenCode permissions documentation](https://opencode.ai/docs/permissions/).

## Get started

Once the connection is ready, you can use the tools you already know. You do not need to enter a tool name or remember its settings.

For the best results:

1. Ask your AI tool which Nordcraft account it is connected to.
2. Ask it to find your project.
3. Ask it to list the branches or create a new feature branch.
4. Ask it to inspect, update, and validate files on that branch.
5. Ask it to show you the changes before you merge them.

If your AI tool chooses the wrong project or branch, tell it the project's short ID and branch name. Both are included in the project and branch results.

File changes are saved to the branch you select. The `main` branch is read-only, so ask your AI tool to create or use a feature branch for changes.

You can also ask your AI tool directly, for example:

- “Use Nordcraft to find my website projects and show their branches.”
- “Look at the components on my latest feature branch and suggest accessibility improvements.”
- “Update the header on my feature branch, check the files for issues, and show me the changes before I merge them.”

## Available tools

After you sign in, the Nordcraft tools become available to your AI tool. You will usually use them by describing what you want in everyday language. The list below explains what each tool can do and what information it needs.

### Your account and projects

| Tool              | What it does                                                                     | Information needed                                                                   |
| ----------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `current_user`    | Checks which Nordcraft account is connected and which permissions are available. | Nothing                                                                              |
| `projects_search` | Finds projects that you can access.                                              | Optional filters for a project's short ID, name, organization, visibility, or type   |
| `projects_create` | Creates a new project from Nordcraft's starter template.                         | A project name, short ID, organization, and whether the project is private or public |

A project name can be up to 64 characters. A short ID can contain up to 40 lowercase letters or numbers.

`projects_search` returns up to 100 projects, with the most recently updated projects first. You can search by all or part of a project name, and the search does not consider capitalization.

### Branches and changes

| Tool              | What it does                                                                   | Information needed                                   |
| ----------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------- |
| `branches_search` | Lists a project's branches, with the newest branches first.                    | The project                                          |
| `branches_create` | Creates a new branch in a project.                                             | The project and a name for the new branch            |
| `diff`            | Shows what has changed on a branch compared with `main`.                       | The project and branch                               |
| `preview_sync`    | Previews merging changes from `main` into a branch and checks for conflicts.   | The project, branch, and optional conflict decisions |
| `sync_from_main`  | Merges changes from `main` into a branch and commits the result to the branch. | The project, branch, and conflict decisions          |

A branch name must start with a lowercase letter. It can contain lowercase letters, numbers, and dashes, and can be up to 32 characters long.

### Project files

| Tool             | What it does                                                                       | Information needed                                |
| ---------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------- |
| `files_glob`     | Finds files by folder or name pattern.                                             | The project, branch, and an optional file pattern |
| `files_search`   | Searches project files for matching text or regular expressions.                   | The project, branch, and search pattern           |
| `files_read`     | Reads a project file and returns it in a format that is easy for AI to understand. | The project, branch, and file                     |
| `files_edit`     | Makes a change to one new or existing file and saves it to the branch.             | The project, branch, and requested change         |
| `files_rename`   | Renames a component, page, formula, or action within its folder.                   | The project, branch, file, and new name           |
| `files_delete`   | Removes a component, page, formula, action, or route from a project.               | The project, branch, and file to delete           |
| `files_validate` | Checks one or more project files for issues.                                       | The project, branch, and files to check           |

The AI tool handles the file locations and edit format for you. To point it to a specific file, you can describe the folder and name, such as `components/Header`. File searches are case-sensitive.

### Media

| Tool           | What it does                                                                               | Information needed                               |
| -------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------ |
| `media_list`   | Lists the images in the project's media library, with the newest images first.             | The project, branch, and an optional search term |
| `media_view`   | Shows images from the media library, along with their exact width, height, type, and size. | The project, branch, and up to 20 images         |
| `media_add`    | Adds an image from the web to the media library.                                           | The project, branch, image URL, and a file name  |
| `media_upload` | Uploads an image from your computer to the media library.                                  | The project, branch, and a file name             |

`media_list` returns 50 images at a time. You can search by all or part of an image's file name or description, and the search does not consider capitalization.

`media_upload` accepts PNG, JPEG, GIF, WebP, and SVG files up to 10 MB. Your AI tool needs to be able to run commands on your computer to upload a file, because the upload itself happens from your computer rather than through the AI tool.

:::info
Only add images that you have the rights to use. If your AI tool chooses an image from the web for you, ask it where the image came from and check its license before you publish.
:::

### Built-in Nordcraft guidance

These tools do not change your project. Instead, they give your AI tool additional guidance for working with Nordcraft correctly.

| Tool                    | Guidance it provides                                                  |
| ----------------------- | --------------------------------------------------------------------- |
| `skill-action`          | Creating custom actions and workflow steps                            |
| `skill-formula`         | Creating project formulas and calculations                            |
| `skill-component`       | Building components and pages, including their workflows and settings |
| `skill-theme`           | Working with themes, fonts, colors, and design variations             |
| `skill-stdlib-formulas` | Using Nordcraft's built-in formulas                                   |
| `skill-stdlib-actions`  | Using Nordcraft's built-in actions                                    |
| `skill-sync`            | Resolving conflicts and syncing branches with `main`                  |
| `skill-auth`            | Adding sign-up, sign-in, sign-out, and protected pages with Supabase  |
| `skill-routes`          | Setting up redirects and proxies with routes                          |
| `skill-media`           | Using images from the media library, including alt text and sizes     |

## Keep your projects safe

The AI tool acts on your behalf and can make real changes to your Nordcraft account. Only connect tools that you trust, and review the permissions and actions they request.

:::warning
Work on a feature branch. Review every change, check edited files for issues, and inspect the branch changes before merging anything into your live project.
:::

Keep the connection safe by following these guidelines:

- Review requested permissions and only approve the access you need.
- Review changes before allowing an AI tool to make them automatically.
- Do not commit passwords, access tokens, or other secrets to source control.
- Do not store passwords, access tokens, or other secrets in Nordcraft project files.
- Disconnect the server from your AI tool when you no longer need it.

## Troubleshooting

### Your AI tool can't connect, or shows “Unauthorized”

Disconnect the Nordcraft server in your AI tool, connect it again, and sign in to Nordcraft.

If that does not help, check that the server address is exactly `https://mcp.nordcraft.com`. You can find the setup steps for each tool under [Connect your AI tool](#connect-your-ai-tool).

### The approval page has expired

Go back to your AI tool and connect again. You have 10 minutes to approve a connection.

### “The Nordcraft MCP server has moved”

Remove the Nordcraft server from your AI tool and add it again with `https://mcp.nordcraft.com`. You see this message when your AI tool uses an old address.

### A project or branch “does not exist, or you don't have access to it”

Ask your AI tool which Nordcraft account it is connected to. It may be a different account than you expect.

If the account is correct, check the following:

- Your AI tool uses the project's short ID, not its name.
- The branch name is spelled correctly.
- You have access to the project. If someone else owns it, ask them for access in Nordcraft.

### “Token missing required scope” or “Token does not have access to project”

Disconnect the Nordcraft server in your AI tool, connect it again, and approve the access your AI tool should have. You see these messages when the connection was not given the permission or project it needs.

### “The AI can't save to the main branch”

Ask your AI tool to create a branch and make the change there. The `main` branch is read-only for AI tools.

### Only part of a change was saved

Ask your AI tool to fix the parts that could not be applied, send them again, and then validate the file. The reply to your AI tool lists those parts and explains why they failed.

### An image won't upload

Check that the image is a PNG, JPEG, GIF, WebP, or SVG file and no larger than 10 MB.

Your AI tool must also be able to run commands on your computer to upload a file. If it cannot, upload the image in the Nordcraft editor, or give your AI tool a public link to the image.

### New tools or changes don't show up

Reconnect the Nordcraft server or start a new conversation. Your AI tool may be using a saved list of tools.

### Your AI tool asks for approval on every action

Check if your AI tool lets you always allow a Nordcraft tool. Many do, either on the approval prompt itself or in the settings. The [setup sections](#connect-your-ai-tool) show the setting for some AI tools. Approval prompts come from your AI tool, not from Nordcraft.

Start with the tools that only read, such as `files_read`, `files_search`, and `diff`.

:::warning
If you always allow tools like `files_edit`, `files_delete`, `files_rename`, and `sync_from_main`, changes to a branch happen without asking you first.
:::

### Still need help?

Ask in the [Help Forum](https://forum.nordcraft.com/) or email [hello@nordcraft.com](mailto:hello@nordcraft.com). Include the following:

- The name of your AI tool
- The project's short ID
- The error message

Never share a password or access token.
