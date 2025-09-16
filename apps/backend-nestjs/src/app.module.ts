import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { TurmasModule } from './modules/turma.module';
import { AlunoModule } from './modules/aluno.module';
import { UsersModule } from './users/users.module';
import { SquadsModule } from './modules/squads.module';
import { AuthModule } from './auth/auth.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/seu-banco'),

    TurmasModule,
    AlunoModule,
    UsersModule,
    AuthModule, 
    SquadsModule
  ],
})
export class AppModule {}
