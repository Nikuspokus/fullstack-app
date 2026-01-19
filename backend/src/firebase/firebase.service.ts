import { Injectable, OnModuleInit } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { Firestore } from 'firebase-admin/firestore';
import * as path from 'path';

@Injectable()
export class FirebaseService implements OnModuleInit {
    private firestore: Firestore;

    onModuleInit() {
        // Initialize Firebase Admin
        const credentialsPath = path.join(
            process.cwd(),
            'firebase-credentials.json',
        );

        try {
            admin.initializeApp({
                credential: admin.credential.cert(credentialsPath),
            });

            this.firestore = admin.firestore();
            console.log('✅ Firebase initialized successfully');
        } catch (error) {
            console.error('❌ Firebase initialization error:', error.message);
            console.log(
                '⚠️  Make sure firebase-credentials.json exists in the backend root directory',
            );
        }
    }

    getFirestore(): Firestore {
        return this.firestore;
    }

    // Helper method to get a collection reference
    collection(collectionName: string) {
        return this.firestore.collection(collectionName);
    }

    // Helper method to get a document reference
    doc(collectionName: string, docId: string) {
        return this.firestore.collection(collectionName).doc(docId);
    }
}
