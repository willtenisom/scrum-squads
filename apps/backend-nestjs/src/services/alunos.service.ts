import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Aluno, AlunoDocument } from '../schemas/aluno.schema';
import { CreateAlunoDto } from '../entities/dto/create-aluno.dto';
import { UpdateAlunoDto } from '../entities/dto/update-aluno.dto';

// Interface para retorno normalizado
export interface AlunoDto {
  id: string;
  nome: string;
  email: string;
  turma: string;       // agora obrigatório
  squad?: string;
}

@Injectable()
export class AlunosService {
  constructor(
    @InjectModel(Aluno.name) private alunoModel: Model<AlunoDocument>,
  ) {}

  // 🔹 Listar todos os alunos (admin) com normalização
  async findAll(): Promise<AlunoDto[]> {
    const alunos = await this.alunoModel.find().exec();
    return alunos.map(a => this.normalizeAluno(a));
  }

  // 🔹 Buscar aluno por ID (admin) com normalização
  async findById(id: string): Promise<AlunoDto> {
    if (!Types.ObjectId.isValid(id)) throw new BadRequestException('ID inválido.');
    const aluno = await this.alunoModel.findById(id).exec();
    if (!aluno) throw new NotFoundException(`Aluno com id ${id} não encontrado`);
    return this.normalizeAluno(aluno);
  }

  // 🔹 Criar aluno (admin)
  async create(createAlunoDto: CreateAlunoDto): Promise<AlunoDto> {
    try {
      const createdAluno = new this.alunoModel(createAlunoDto);
      const saved = await createdAluno.save();
      return this.normalizeAluno(saved);
    } catch (error: unknown) {
      throw new BadRequestException('Erro ao criar aluno. Verifique os dados enviados.');
    }
  }

  // 🔹 Atualizar aluno (admin)
  async update(id: string, updateAlunoDto: UpdateAlunoDto): Promise<AlunoDto> {
    if (!Types.ObjectId.isValid(id)) throw new BadRequestException('ID inválido.');
    const updatedAluno = await this.alunoModel
      .findByIdAndUpdate(id, updateAlunoDto, { new: true })
      .exec();
    if (!updatedAluno) throw new NotFoundException(`Aluno com id ${id} não encontrado`);
    return this.normalizeAluno(updatedAluno);
  }

  // 🔹 Remover aluno (admin)
  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) throw new BadRequestException('ID inválido.');
    const result = await this.alunoModel.findByIdAndDelete(id).exec();
    if (!result) throw new NotFoundException(`Aluno com id ${id} não encontrado`);
  }

  // 🔹 Verifica se o aluno requisitante existe na turma e com o nome informado
  async findByNameAndTurma(nome: string, turmaId: string): Promise<AlunoDto | null> {
    const aluno = await this.alunoModel.findOne({ nome, turma: turmaId }).exec();
    if (!aluno) return null;
    return this.normalizeAluno(aluno);
  }

  // 🔹 Retorna todos os alunos de uma turma
  async findAllByTurma(turmaId: string): Promise<AlunoDto[]> {
    const alunos = await this.alunoModel.find({ turma: turmaId }).exec();
    return alunos.map(a => this.normalizeAluno(a));
  }

  // 🔹 Função auxiliar para normalizar alunos
  private normalizeAluno(aluno: AlunoDocument): AlunoDto {
    return {
      id: aluno._id.toString(),
      nome: aluno.nome,
      email: aluno.email,
      turma: aluno.turma?.toString() || "",  // obrigatório
      squad: aluno.squad?.toString(),
    };
  }
}
