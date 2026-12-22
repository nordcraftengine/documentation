---
title: Services (deprecated)
description: Services are deprecated in Nordcraft. Learn how to manage existing services, move your APIs off them, and connect back ends with connectors and APIs instead.
---

# Services (deprecated)

::: warning
Services are deprecated and you can no longer create new ones. Existing services continue to work. For new integrations, use a [connector](/connectors) with the AI Assistant, or [set up the API yourself](/connecting-data/working-with-apis).
:::

Services store the connection details of a back-end provider, such as Supabase, Xano or any provider with an OpenAPI specification, and use them to pre-fill new APIs.

If your project has no services, the editor does not show any service functionality. If your project already has a service, you can still use, edit and delete it.

## What to use instead

You can connect to any back end without a service:

- **With the AI Assistant**: Add a [connector](/connectors) for your back end, then ask the AI Assistant to set up the APIs you need. There are standard connectors for Contentful, DatoCMS, Supabase, Umbraco and Xano, and you can add a custom connector for any other MCP server.
- **Manually**: [Create an API](/connecting-data/working-with-apis) and enter the URL, headers and body from your provider's documentation.

A connector gives the AI Assistant access to your back end while you build. Your website itself always fetches data through [APIs](/connecting-data/overview).

::: tip
Store values that several APIs share, such as a base URL or a publishable key, in [project formulas](/formulas/project-formulas). You can then change them in one place. Never store secret keys in a formula or an API.
:::

For Supabase, you can also install the [Supabase Connect](https://supabase_connect.nordcraft.site/) package, which covers auth, realtime and file uploads. To start a new website with the package already set up, use the [Nordbase](https://nordbase.nordcraft.site) template.

## Move an API off a service

APIs that were created from a service keep working, so you do not have to move them. If you want to remove a service from your project, detach its APIs first.

![The API panel is open. A Contentful service is connected. The three dot menu at the top right of the API panel has been clicked, revealing a menu with one option to click: detach service.|16/9](detach-service.webp 'Detach service')

1. Click the [kbd]Services[kbd] button in the left sidebar, right-click the service and select **Find references** to see which APIs use it
2. Open each API, click the three dot menu in the top right of the API panel and select **Detach service**
3. When no APIs use the service, right-click it in the sidebar and select **Delete**

Detaching only removes the link between the API and the service. The API keeps its URL, headers, parameters and body, and you can edit all of them, including the URL path.

## Manage existing services

The following applies to projects that already have at least one service.

### Use a service in an API

1. When [creating a new API](/connecting-data/working-with-apis#connect-a-new-api), find your service in the **Services** section
2. Choose an endpoint, if the service lists them
3. Adjust the pre-filled request details as needed

You cannot edit the URL path of an API while it is linked to a service. To change it, [detach the API](#move-an-api-off-a-service).

### Edit a service

![The edit service dialog is open for an OpenAPI service named Custom. Below the name there are two input fields for a base URL and a docs URL. These values can also be defined via formulas, indicated by the fx buttons to the right of each input. The top of the dialog has buttons to delete the service, test the connection and confirm the changes. The image is annotated with numbers that relate to the text below.|16/9](configure-custom-service.webp 'Edit a service')

Click the [kbd]Services[kbd] button in the left sidebar and select a service to edit its name **(1)** and connection settings **(2)**:

- **Supabase**: Click [kbd]Connect Supabase[kbd] to sign in and pick a project. Supabase does not expose its OpenAPI documentation publicly, so Nordcraft needs you to sign in to read your endpoints. The sign-in is stored in a cookie in your browser. To use GraphQL, [enable the GraphQL extension](https://supabase.com/docs/guides/database/extensions/pg_graphql#enable-the-extension) and [allow introspection queries](https://github.com/orgs/supabase/discussions/46320).
- **Xano**: Set the **Base URL** of your API group. In Xano, select **API** in the left menu, choose the API group and click [kbd]Copy base URL[kbd]. The group's **Swagger (OpenAPI) Documentation** setting must be **Public** for Nordcraft to read your endpoints.
- **OpenAPI (custom)**: Set the **Base URL** that applies to all paths, and the **Docs URL** of the OpenAPI JSON specification file. Versions 2 and 3 of the [OpenAPI Specification](https://swagger.io/resources/open-api/) are supported.
