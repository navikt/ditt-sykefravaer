import { beforeEach, describe, expect, it, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { FormProvider, useForm } from 'react-hook-form'
import { ReactElement } from 'react'

import { render, screen } from '../../../../../utils/test/testUtils'
import { logUmamiEvent } from '../../../../umami/umami'

import ArbeidsledigArbeidsgiverField from './ArbeidsledigArbeidsgiverField'

vi.mock('../../../../umami/umami', () => ({ logUmamiEvent: vi.fn() }))

const arbeidsgivere = [{ orgNavn: 'Enkeltpersonforetak', orgnummer: '987654321' }]

function ArbeidsledigArbeidsgiverFieldInForm(): ReactElement {
    const form = useForm()
    return (
        <FormProvider {...form}>
            <ArbeidsledigArbeidsgiverField arbeidsgivere={arbeidsgivere} />
        </FormProvider>
    )
}

describe('ArbeidsledigArbeidsgiverField', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('sender ikke orgnummer til umami', async () => {
        render(<ArbeidsledigArbeidsgiverFieldInForm />)

        await userEvent.click(screen.getByRole('radio', { name: /Enkeltpersonforetak/ }))
        await userEvent.click(screen.getByRole('radio', { name: 'Ikke relevant' }))

        expect(logUmamiEvent).toHaveBeenNthCalledWith(
            1,
            expect.objectContaining({ data: expect.objectContaining({ svar: 'valgt' }) }),
        )
        expect(logUmamiEvent).toHaveBeenNthCalledWith(
            2,
            expect.objectContaining({ data: expect.objectContaining({ svar: 'ikke relevant' }) }),
        )
        expect(JSON.stringify(vi.mocked(logUmamiEvent).mock.calls)).not.toContain('987654321')
    })
})
