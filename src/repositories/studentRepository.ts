import Student, { IStudent } from '../models/studentModel';
import { APIFeatures } from '../utils/apiFeatures';

class StudentRepository {
    async create(data: Partial<IStudent>): Promise<IStudent> {
        const student = new Student(data);
        return await student.save();
    }

    async findAll(queryString: any): Promise<IStudent[]> {
        const features = new APIFeatures(Student.find(), queryString)
            .search()
            .filter()
            .sort()
            .limitFields()
            .paginate();

        return await features.query;
    }

    async findById(id: string): Promise<IStudent | null> {
        return await Student.findById(id);
    }

    async update(id: string, data: Partial<IStudent>): Promise<IStudent | null> {
        return await Student.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true,
        });
    }

    async delete(id: string): Promise<IStudent | null> {
        return await Student.findByIdAndDelete(id);
    }
}

export default new StudentRepository();
