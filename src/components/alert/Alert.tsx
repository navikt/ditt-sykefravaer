import { Button, InfoCard, InfoCardProps } from '@navikt/ds-react'
import { InformationSquareIcon } from '@navikt/aksel-icons'
import { CheckmarkCircleIcon } from '@navikt/aksel-icons'
import { XMarkOctagonIcon } from '@navikt/aksel-icons'
import { XMarkIcon } from '@navikt/aksel-icons'
import { ExclamationmarkTriangleIcon } from '@navikt/aksel-icons'
import { ReactNode } from 'react'

type Variant = 'success' | 'info' | 'warning' | 'error'

export default function Alert({
    children,
    variant,
    className,
    size,
    role,
    'aria-live': ariaLive,
    closeButton,
    onClose,
}: {
    children: ReactNode
    variant: Variant
    className?: string
    size?: InfoCardProps['size']
    role?: InfoCardProps['role']
    'aria-live'?: InfoCardProps['aria-live']
    closeButton?: boolean
    onClose?: () => void
}) {
    type Variantdesign = {
        farge: InfoCardProps['data-color']
        ikon: ReactNode
    }
    const variantutforming: Record<Variant, Variantdesign> = {
        success: {
            farge: 'success',
            ikon: <CheckmarkCircleIcon aria-hidden fontSize="1.5rem" />,
        },
        info: {
            farge: 'info',
            ikon: <InformationSquareIcon aria-hidden fontSize="1.5rem" />,
        },
        warning: {
            farge: 'warning',
            ikon: <ExclamationmarkTriangleIcon aria-hidden fontSize="1.5rem" />,
        },
        error: {
            farge: 'danger',
            ikon: <XMarkOctagonIcon aria-hidden fontSize="1.5rem" />,
        },
    }

    return (
        <InfoCard
            data-color={variantutforming[variant].farge}
            className={className}
            size={size}
            role={role}
            aria-live={ariaLive}
        >
            <InfoCard.Message icon={variantutforming[variant].ikon}>
                {closeButton ? (
                    <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">{children}</div>
                        <Button
                            type="button"
                            size="small"
                            variant="tertiary-neutral"
                            aria-label="Lukk varsel"
                            icon={<XMarkIcon aria-hidden />}
                            onClick={onClose}
                        />
                    </div>
                ) : (
                    children
                )}
            </InfoCard.Message>
        </InfoCard>
    )
}
