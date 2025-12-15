# Release Workflow & Rollback Strategy

## Release Workflow
The release process follows a GitFlow-inspired model:
1. **Pull Request**: Code is merged into `main`.
2. **CI Stage**: `azure-pipelines.yml` triggers. Dependencies are installed, tests are run, and a Docker image is built and pushed to Azure Container Registry (ACR).
3. **Manual Approval**: The `Deploy` stage target the `production` environment. In Azure DevOps, this environment is configured with **Approvals and Checks** to require a manual sign-off before deployment.
4. **CD Stage**: The application is deployed to an Azure App Service **Staging Slot**.
5. **Slot Swap**: After smoke tests, the staging slot is swapped with production (manual or automated).

## Rollback Strategy
In case of failure during or after deployment:

### 1. Slot Swap Rollback
If the failure is detected immediately after a swap, perform another swap to revert the production traffic back to the previous stable version.

### 2. Pipeline Rollback
Azure Pipelines supports redeploying a previous successful build:
- Navigate to the **Releases** or **Pipeline Runs**.
- Select the last known good run.
- Click **Redeploy**.

### 3. Manual Image Revert
Update the App Service configuration to point back to the previous Docker image tag in ACR:
```bash
az webapp config container set --name my-app --resource-group my-rg --docker-custom-image-name myregistry.azurecr.io/app:previous-tag
```

## Manual Approval Configuration
To enable manual approvals:
1. Go to **Pipelines** -> **Environments**.
2. Select the `production` environment.
3. Click on the three dots -> **Approvals and checks**.
4. Add **Approvals** and specify the required approvers.
