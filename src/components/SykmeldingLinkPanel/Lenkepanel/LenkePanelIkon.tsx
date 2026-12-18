import { ReactElement } from 'react'
import { StethoscopeIcon } from '@navikt/aksel-icons'
import { ExclamationmarkTriangleIcon } from '@navikt/aksel-icons'

interface Icon {
    hover?: boolean
}

export default function LenkepanelIkon(nySykmelding: boolean, avslaattSykmelding: boolean): ReactElement {
    switch (true) {
        case nySykmelding && avslaattSykmelding:
            return <DeclinedIcon />
        case avslaattSykmelding:
            return <ExclamationmarkTriangleIcon title="varseltrekant" fontSize="2.5rem" />
        default:
            return <StethoscopeIcon title="stetoskop" fontSize="2.5rem" />
    }
}

function DeclinedIcon({ hover = false }: Icon): ReactElement {
    if (hover) {
        return (
            <svg
                width="46"
                height="46"
                viewBox="0 0 46 46"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-hidden
            >
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M23.3492 0L22.94 0.00399278C16.7911 0.111798 11.0035 2.59731 6.64541 7.00334C2.25534 11.4413 -0.102396 17.2508 0.00341263 23.3638C0.223016 36.0149 10.1351 45.925 22.5686 45.925L22.9739 45.921C35.8426 45.6994 46.134 35.2183 45.9124 22.5632C45.6928 9.91209 35.7808 0 23.3492 0ZM21.9597 11.9784C21.9597 11.4274 22.4069 10.9802 22.9579 10.9802C23.5069 10.9802 23.9561 11.4274 23.9561 11.9784V25.9531C23.9561 26.5041 23.5069 26.9513 22.9579 26.9513C22.4069 26.9513 21.9597 26.5041 21.9597 25.9531V11.9784ZM22.9939 34.9369C22.9819 34.9369 22.9699 34.9369 22.9579 34.9369C21.8699 34.9369 20.9795 34.0664 20.9615 32.9764C20.9416 31.8744 21.82 30.964 22.922 30.9461C22.934 30.9461 22.946 30.9441 22.9579 30.9441C24.046 30.9441 24.9344 31.8165 24.9543 32.9065C24.9743 34.0085 24.0939 34.9169 22.9939 34.9369Z"
                    fill="#0067C5"
                />
            </svg>
        )
    }
    return (
        <svg
            width="46"
            height="47"
            viewBox="0 0 46 47"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-hidden
        >
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M0.00341882 23.402C0.223419 36.078 10.1534 46.008 22.6094 46.008L23.0174 46.004C35.9074 45.778 46.2154 35.28 45.9954 22.602C45.7734 9.928 35.8474 0 23.3914 0L22.9814 0.004C16.8214 0.112 11.0214 2.6 6.65542 7.016C2.25942 11.458 -0.102581 17.28 0.00341882 23.402ZM23.0154 2.004L23.3914 2C34.7454 2 43.7934 11.064 43.9954 22.636C44.1954 34.212 34.7694 43.796 22.9814 44.004L22.6094 44.008C11.2554 44.008 2.20542 34.942 2.00342 23.368C1.90742 17.788 4.06342 12.48 8.07742 8.422C12.0754 4.38 17.3794 2.102 23.0154 2.004ZM22.9994 27C22.4474 27 21.9994 26.552 21.9994 26V12C21.9994 11.448 22.4474 11 22.9994 11C23.5514 11 23.9994 11.448 23.9994 12V26C23.9994 26.552 23.5514 27 22.9994 27ZM24.9994 33C24.9994 34.1046 24.104 35 22.9994 35C21.8948 35 20.9994 34.1046 20.9994 33C20.9994 31.8954 21.8948 31 22.9994 31C24.104 31 24.9994 31.8954 24.9994 33Z"
                fill="#3E3832"
            />
        </svg>
    )
}
