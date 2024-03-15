import { GraphQLDefinitionsFactory } from "@nestjs/graphql";
import { join } from "path";

//import { makeExecutableSchema } from '@graphql-tools/schema'

const definitionsFactory = new GraphQLDefinitionsFactory();

definitionsFactory.generate({
    typePaths: ['./**/notifications/schema/notifications.graphql'],
    path: join(process.cwd(), 'notifications.ts'),
    outputAs: 'class'
})