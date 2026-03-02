## Layouts

Vue components in this dir are used as layouts for the dev/demo UI.

- By default, `default.vue` is used unless specified in route meta.
- Pages can switch layouts via SFC route meta:

```vue
<route lang="yaml">
meta:
  layout: home
</route>
```
