import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
    private readonly collectionName = 'users';

    constructor(private readonly firebaseService: FirebaseService) { }

    async create(createUserDto: CreateUserDto) {
        const collection = this.firebaseService.collection(this.collectionName);
        const docRef = await collection.add({
            ...createUserDto,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });

        const doc = await docRef.get();
        return {
            id: docRef.id,
            ...doc.data(),
        };
    }

    async findAll() {
        const collection = this.firebaseService.collection(this.collectionName);
        const snapshot = await collection.get();

        if (snapshot.empty) {
            return [];
        }

        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));
    }

    async findOne(id: string) {
        const docRef = this.firebaseService.doc(this.collectionName, id);
        const doc = await docRef.get();

        if (!doc.exists) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }

        return {
            id: doc.id,
            ...doc.data(),
        };
    }

    async update(id: string, updateUserDto: UpdateUserDto) {
        const docRef = this.firebaseService.doc(this.collectionName, id);
        const doc = await docRef.get();

        if (!doc.exists) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }

        await docRef.update({
            ...updateUserDto,
            updatedAt: new Date().toISOString(),
        });

        const updatedDoc = await docRef.get();
        return {
            id: updatedDoc.id,
            ...updatedDoc.data(),
        };
    }

    async remove(id: string) {
        const docRef = this.firebaseService.doc(this.collectionName, id);
        const doc = await docRef.get();

        if (!doc.exists) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }

        await docRef.delete();
        return {
            message: `User with ID ${id} successfully deleted`,
            id,
        };
    }
}
