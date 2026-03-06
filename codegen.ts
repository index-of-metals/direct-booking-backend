import type { CodegenConfig } from '@graphql-codegen/cli'

const config: CodegenConfig = {
  schema: './schema.graphql',
  generates: {
    'types/generated.ts': {
      plugins: ['typescript'],
      config: {
        namingConvention: 'keep',
        enumsAsTypes: true,
        scalars: {
          DateTime: 'string',
          JSON: 'Record<string, any>',
          PasswordState: '{ isSet: boolean }',
        },
      },
    },
  },
}

export default config
