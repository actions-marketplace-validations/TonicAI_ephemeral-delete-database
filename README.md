# Delete Tonic Ephemeral Database

A GitHub Action that deletes a database in Tonic Ephemeral. Completes successfully if the database was found or deleted or if database was not found.

## Inputs

| Input | Description | Required | Default |
|-------|-------------|----------|---------|
| `ephemeral-url` | Tonic Ephemeral API URL (e.g., `https://ephemeral.tonic.ai`) | No | `https://ephemeral.tonic.ai` |
| `ephemeral-api-key` | API key for authentication. Store as secret. | Yes | - |
| `database-entity-id` | Database entity ID to delete | Yes | - |

### Usage Example

```yaml
- name: Delete ephemeral database
  uses: ./.github/actions/structural/delete-ephemeral-database
  with:
    ephemeral-api-key: ${{ secrets.EPHEMERAL_API_KEY }}
    database-entity-id: ${{ steps.create-db.outputs.database-id }}
```