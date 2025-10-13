# Delete Tonic Ephemeral Database

A GitHub Action to delete a database in Tonic Ephemeral.

## About

This action allows you to clean up ephemeral databases as part of your CI/CD pipeline. It's commonly used in cleanup steps after testing or when a PR is closed to remove temporary test databases.

### Usage Example

```yaml
- name: Delete ephemeral database
  uses: ./.github/actions/structural/delete-ephemeral-database
  with:
    ephemeral-api-key: ${{ secrets.EPHEMERAL_API_KEY }}
    database-entity-id: ${{ steps.create-db.outputs.database-id }}
```

### With Custom API URL

```yaml
- name: Delete ephemeral database
  uses: ./.github/actions/structural/delete-ephemeral-database
  with:
    ephemeral-api: 'https://your-instance.ephemeral.ai'
    ephemeral-api-key: ${{ secrets.EPHEMERAL_API_KEY }}
    database-entity-id: ${{ steps.create-db.outputs.database-id }}
```

### Cleanup on PR Close

```yaml
name: Cleanup Ephemeral Database

on:
  pull_request:
    types: [closed]

jobs:
  cleanup:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Get database ID from PR
        id: get-db-id
        run: |
          # Extract database ID from PR labels or comments
          DB_ID=$(gh pr view ${{ github.event.pull_request.number }} --json labels --jq '.labels[] | select(.name | startswith("db-")) | .name | split("-")[1]')
          echo "database-id=$DB_ID" >> $GITHUB_OUTPUT
        env:
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}

      - name: Delete ephemeral database
        uses: ./.github/actions/structural/delete-ephemeral-database
        with:
          ephemeral-api-key: ${{ secrets.EPHEMERAL_API_KEY }}
          database-entity-id: ${{ steps.get-db-id.outputs.database-id }}
```

## Inputs

| Input | Description | Required | Default |
|-------|-------------|----------|---------|
| `ephemeral-api` | Tonic Ephemeral API URL (e.g., `https://ephemeral.tonic.ai`) | No | `https://ephemeral.tonic.ai` |
| `ephemeral-api-key` | API key for authentication. Store as secret. | Yes | - |
| `database-entity-id` | Database entity ID to delete | Yes | - |

## Behavior

### Success Cases

- **202**: Database deleted successfully
- **404**: Database not found (already deleted) - logs info message and succeeds

## License

MIT

## Support

For issues or questions:
- Tonic Ephemeral Documentation: https://docs.tonic.ai
- Tonic Support: support@tonic.ai