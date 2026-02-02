import { Request, Response } from 'express';
import studentService from '../services/studentService';

class StudentController {
    async createStudent(req: Request, res: Response): Promise<void> {
        try {
            const student = await studentService.createStudent(req.body);
            res.status(201).json({
                status: 'success',
                data: {
                    student,
                },
            });
        } catch (err: any) {
            res.status(400).json({
                status: 'fail',
                message: err.message,
            });
        }
    }

    async getAllStudents(req: Request, res: Response): Promise<void> {
        try {
            const students = await studentService.getAllStudents(req.query);
            res.status(200).json({
                status: 'success',
                results: students.length,
                data: {
                    students,
                },
            });
        } catch (err: any) {
            res.status(500).json({
                status: 'error',
                message: err.message,
            });
        }
    }

    async getStudent(req: Request, res: Response): Promise<any> {
        try {
            const student = await studentService.getStudentById(req.params.id as string);
            if (!student) {
                return res.status(404).json({
                    status: 'fail',
                    message: 'Student not found',
                });
            }
            res.status(200).json({
                status: 'success',
                data: {
                    student,
                },
            });
        } catch (err: any) {
            res.status(500).json({
                status: 'error',
                message: err.message,
            });
        }
    }

    async updateStudent(req: Request, res: Response): Promise<any> {
        try {
            const student = await studentService.updateStudent(req.params.id as string, req.body);
            if (!student) {
                return res.status(404).json({
                    status: 'fail',
                    message: 'Student not found',
                });
            }
            res.status(200).json({
                status: 'success',
                data: {
                    student,
                },
            });
        } catch (err: any) {
            res.status(400).json({
                status: 'fail',
                message: err.message,
            });
        }
    }

    async deleteStudent(req: Request, res: Response): Promise<any> {
        try {
            const student = await studentService.deleteStudent(req.params.id as string);
            if (!student) {
                return res.status(404).json({
                    status: 'fail',
                    message: 'Student not found',
                });
            }
            res.status(204).json({
                status: 'success',
                data: null,
            });
        } catch (err: any) {
            res.status(500).json({
                status: 'error',
                message: err.message,
            });
        }
    }
}

export default new StudentController();
