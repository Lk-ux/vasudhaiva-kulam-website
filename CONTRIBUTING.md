# Contributing

Thank you for helping improve the site. Keep contributions focused on the problem being addressed, and prefer the simplest change that fully meets the requirement. Reuse the existing architecture, components, tools, and dependencies before adding new ones.

## Development checks

Use Node.js `>=22.23.4`. Before opening a pull request, run the checks and production build:

```sh
npm ci
npm run check
npm run build
```

In your pull request, summarize the change, explain any important trade-offs, and report which checks you ran. Mention any checks you could not run.

## Cost considerations

Do not introduce services, dependencies, or infrastructure that add project costs. Prefer existing capabilities and sustainable free alternatives. Before adopting an external service, verify that expected usage can remain free and cannot trigger charges. If no suitable no-cost option exists, document the limitation rather than introducing a paid solution.
