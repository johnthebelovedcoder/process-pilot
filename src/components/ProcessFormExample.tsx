import React, { useState } from 'react';
import { processService } from '@/services/processService';
import { useAuth } from '@/contexts/AuthContext';

const ProcessFormExample: React.FC = () => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { token } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            if (!token) {
                throw new Error("Authentication token not found.");
            }
            const result = await processService.createProcess(token, { name, description });
            console.log('Process created:', result);
            // Handle success (e.g., show a success message, redirect, etc.)
        } catch (err) {
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Create a New Process</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div>
                <label htmlFor="name">Process Name:</label>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="description">Description:</label>
                <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />
            </div>
            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Creating...' : 'Create Process'}
            </button>
        </form>
    );
};

export default ProcessFormExample;
