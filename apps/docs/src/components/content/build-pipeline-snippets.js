// Code samples for build-pipeline.mdx. They live in a .js file because MDX strips indentation from multi-line expressions.
// VarCodeBlock replaces each {{name}} with the value that the page sets with SetVar.

export const buildBase = `zerops:
  # hostname of your service
  - setup: app
    # ==== how to build your application ====
    build:
      # REQUIRED. Sets the base technology for the build environment:
      base: {{baseImage}}
      ...`;

export const buildInstall = `zerops:
  # hostname of your service
  - setup: app
    # ==== how to build your application ====
    build:
      # REQUIRED. Sets the base technology for the build environment:
      base: {{baseImage}}
      prepareCommands:
        - sudo zsc install {{zscInstallExample}}
      ...`;

export const buildPrepare = `zerops:
  # hostname of your service
  - setup: app
    # ==== how to build your application ====
    build:
      # REQUIRED. Set the base technology for the build environment:
      base: {{baseImage}}

      # OPTIONAL. Customize the build environment by installing additional packages
      # or tools to the base build environment.
      prepareCommands:
{{buildPrepareLines}}
      ...`;

export const deployFiles = `# REQUIRED. Select which files / folders to deploy after
# the build has successfully finished
deployFiles:
{{deployFilesLines}}`;

export const deployFilesExample = `deployFiles:
{{deployFilesExampleLines}}`;

export const cache = `# OPTIONAL. Which files / folders you want to cache for the next build.
# Next builds will be faster when the cache is used.
cache: {{cacheExample}}`;

export const buildEnvVariables = `zerops:
  # define hostname of your service
  - setup: app
    # ==== how to build your application ====
    build:
      base: {{baseImage}}
        …

      # OPTIONAL. Defines the env variables for the build environment:
      envVariables:
{{buildEnvVariables}}`;

export const runBase = `zerops:
  # hostname of your service
  - setup: app
    # ==== how to build your application ====
    build:
      # REQUIRED. Sets the base technology for the build environment:
      base: {{baseImage}}
      ...

    # ==== how to run your application ====
    run:
      # OPTIONAL. Sets the base technology for the runtime environment:
      base: {{baseImage}}
      ...`;

export const runInstall = `zerops:
  # hostname of your service
  - setup: app
    # ==== how to build your application ====
    build:
      # REQUIRED. Sets the base technology for the build environment:
      base: {{baseImage}}
      ...

    # ==== how to run your application ====
    run:
      # OPTIONAL. Sets the base technology for the runtime environment:
      base: {{baseImage}}
      prepareCommands:
        - sudo zsc install {{zscInstallExample}}
      ...`;

export const runPrepare = `zerops:
  # hostname of your service
  - setup: app
    # ==== how to build your application ====
    build:
      ...

    # ==== how to run your application ====
    run:
      # OPTIONAL. Customise the runtime environment by installing additional packages
      # or tools to the base {{serviceDisplay}} runtime environment.
      prepareCommands:
{{runPrepareLines}}
      ...`;

export const copyFromBuild = `zerops:
  # hostname of your service
  - setup: app
    # ==== how to build your application ====
    build:
      ...
      addToRunPrepare: ./runtime-config.yaml

    # ==== how to run your application ====
    run:
      # OPTIONAL. Customise the runtime environment by installing additional packages
      # or tools to the base {{serviceDisplay}} runtime environment.
      prepareCommands:
{{runPrepareLines}}
      ...`;

export const initCommands = `zerops:
  # hostname of your service
  - setup: app
    # ==== how to build your application ====
    build: ...

    # ==== how to run your application ====
    run:
      # OPTIONAL. Run one or more commands each time a new runtime container
      # is started or restarted. These commands are triggered before
      # your {{serviceDisplay}} application is started.
      initCommands:
        - rm -rf ./cache`;

export const runEnvVariables = `zerops:
  # define hostname of your service
  - setup: app
    # ==== how to run your application ====
    run:
      # OPTIONAL. Defines the env variables for the runtime environment:
      envVariables:
{{runEnvVariables}}`;

export const start = `zerops:
  # hostname of your service
  - setup: app
    # ==== how to build your application ====
    build: ...

    # ==== how to run your application ====
    run:
      # REQUIRED. Your {{serviceDisplay}} application start command
      start: {{startCommand}}`;

export const healthCheckHttpGet = `zerops:
  # hostname of your service
  - setup: app
    # ==== how to build your application ====
    build: ...

    # ==== how to run your application ====
    run:
      # REQUIRED. Your {{serviceDisplay}} application start command
      start: {{startCommand}}

      # OPTIONAL. Define a health check with a HTTP GET request option.
      # Configures the check on http://127.0.0.1:80/status
      healthCheck:
        httpGet:
          port: 80
          path: /status`;

export const healthCheckExec = `zerops:
  # hostname of your service
  - setup: app
    # ==== how to build your application ====
    build: ...

    # ==== how to run your application ====
    run:
      # REQUIRED. Your {{serviceDisplay}} application start command
      start: {{startCommand}}

      # OPTIONAL. Define a health check with a shell command.
      healthCheck:
        exec:
          command: |
            touch grass
            rm -rf life
            mv /outside/user /home/user`;
