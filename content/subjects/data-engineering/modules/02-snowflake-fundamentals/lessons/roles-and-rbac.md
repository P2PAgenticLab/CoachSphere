# Roles and RBAC

Snowflake authorizes roles, not people. A user is granted a role. A role is granted privileges on objects, and a role can be granted to another role. When you run a query you have one role active, and you only see what that role can see. A table you cannot use does not appear as an error until you name it. It often just does not show up.

Privileges are specific. `USAGE` on a database and on a schema is required before `SELECT` on a table inside them means anything. `SELECT` on a table does not include `SELECT` on tables created next week unless you also grant on future tables. `CREATE TABLE` is not included in `USAGE`. dbt needs to create objects in the schemas it owns, so the role it uses is not the same role an analyst uses to read marts.

```sql
grant usage on database analytics to role analyst;
grant usage on schema analytics.marts to role analyst;
grant select on all tables in schema analytics.marts to role analyst;
grant select on future tables in schema analytics.marts to role analyst;
```

The future grant is the one teams forget. The next `dbt run` creates a new mart, the analyst role cannot see it, and someone "fixes" it by granting `ACCOUNTADMIN`. That fix is the incident.

Snowflake ships account roles you should recognize and mostly avoid for daily work. `ACCOUNTADMIN` is the break-glass role. It is not the dbt user and it is not an analyst. `SYSADMIN` is the usual owner of databases and warehouses, and custom roles that create objects should roll up to it so an admin can still manage them. `SECURITYADMIN` manages grants. `USERADMIN` manages users and roles. `PUBLIC` is granted to everyone and should stay nearly empty.

A practical design uses two layers. Access roles hold privileges on a schema, such as `read_raw` or `write_analytics_dev`. Functional roles are the ones you grant to people and service users, such as `analyst` or `transformer`, and those functional roles are granted the access roles they need. You change a person's job by changing role grants, not by editing a hundred table grants.

The dbt service user gets a functional role that can create relations in the target schemas and can read the raw sources. It does not get `ACCOUNTADMIN`, it does not get every warehouse, and it does not own the BI role. A human who is debugging uses their own user, assumes a role with a similar shape, and does not borrow the service password.

Ownership is a privilege too. The role that creates a table owns it. dbt should create tables as the transformer role so that role owns them. If a person creates a hotfix table as `ACCOUNTADMIN`, the transformer role may not be able to replace it on the next run.

### Try this

Describe the role a dbt service user should use on the Harbor & Co. account. Name one privilege it needs on the analytics schemas, one privilege it needs on the raw schema, and the account role it must not use for the scheduled build.
