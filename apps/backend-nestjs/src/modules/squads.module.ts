import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SquadsController } from '../controllers/squad.controller';
import { SquadsService } from '../services/squads.service';
import { Squad, SquadSchema } from '../schemas/squad.schema';
import { Aluno, AlunoSchema } from '../schemas/aluno.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Squad.name, schema: SquadSchema },
      { name: Aluno.name, schema: AlunoSchema },
    ]),
  ],
  controllers: [SquadsController],
  providers: [SquadsService],
  exports: [SquadsService],
})
export class SquadsModule {}
