// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import { useForm } from 'react-hook-form';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { LocalizedFields } from '@/blocks/localized-fields';
import { ToggleRow } from '@/blocks/settings-card';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

afterEach(cleanup);

function NameForm({ labelClassName }: { labelClassName?: string }) {
    const form = useForm({ defaultValues: { name: '' } });

    return (
        <Form {...form}>
            <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel className={labelClassName}>Name</FormLabel>
                        <FormControl>
                            <Input {...field} />
                        </FormControl>
                    </FormItem>
                )}
            />
        </Form>
    );
}

function labelClasses(text: string): string[] {
    return screen.getByText(text).className.split(/\s+/);
}

describe('a label stacked with a vertical margin', () => {
    it('takes its own line in a localized field', () => {
        render(
            <LocalizedFields
                locales={['en']}
                fields={[{ name: 'title', label: 'Title' }]}
                values={{}}
                onChange={vi.fn()}
            />,
        );

        expect(labelClasses('Title')).toContain('block');
    });

    it('takes its own line in a toggle row', () => {
        render(
            <ToggleRow
                id="alerts"
                label="Alerts"
                description="Sent by email"
                checked
                onChange={vi.fn()}
            />,
        );

        expect(labelClasses('Alerts')).toContain('block');
    });

    it('takes its own line in a form item', () => {
        render(<NameForm />);

        expect(labelClasses('Name')).toContain('block');
    });

    it('lets a form label go back to inline', () => {
        render(<NameForm labelClassName="inline" />);

        expect(labelClasses('Name')).toContain('inline');
        expect(labelClasses('Name')).not.toContain('block');
    });
});
