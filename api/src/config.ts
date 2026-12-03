import { z } from 'zod';

//Zod is a checker that mmakes sure the enviromnment variables are valid and meet the requirements specified in the schema.
const Env = z.object({
    //Database URL must begin with postgres in .env
    DATABASE_URL: z.string().startsWith('postgres'),
    //Port must be a number and if not specified, default to 3000
    PORT: z.coerce.number().int().default(3000),
    //The environment must be one of the following: development, test, production. 
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
});

export const env = Env.parse(process.env);