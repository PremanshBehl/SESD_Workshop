import studentRepository from '../repositories/studentRepository';
import { IStudent } from '../models/studentModel';

class StudentService {
    async createStudent(data: Partial<IStudent>): Promise<IStudent> {
        return await studentRepository.create(data);
    }

    async getAllStudents(queryString: any): Promise<IStudent[]> {
        return await studentRepository.findAll(queryString);
    }

    async getStudentById(id: string): Promise<IStudent | null> {
        return await studentRepository.findById(id);
    }

    async updateStudent(id: string, data: Partial<IStudent>): Promise<IStudent | null> {
        return await studentRepository.update(id, data);
    }

    async deleteStudent(id: string): Promise<IStudent | null> {
        return await studentRepository.delete(id);
    }
}

export default new StudentService();
