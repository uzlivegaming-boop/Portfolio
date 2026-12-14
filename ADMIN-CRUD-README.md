# Portfolio — Admin CRUD

## Admin panel
Run the frontend, then open:

`http://localhost:5173/admin`

The panel supports:
- Create: add a project
- Read: list all projects
- Update: edit project details
- Delete: remove a project
- Publish / Draft: control whether a project appears publicly

The public portfolio only renders projects marked as Published.

## Important storage/security note
This version stores project data in the browser's `localStorage`, so changes are local to that browser/device. The login is frontend-only and is not secure for a public production deployment. A real multi-user deployment needs a backend API, database, and server-side authentication. Do not put real secrets in `VITE_*` variables.
