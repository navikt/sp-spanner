import React from 'react'
import {useQuery} from '@tanstack/react-query'
import {useBackend} from '../../external/backend'
import {PersonView} from './PersonView'
import {PersonContext} from '../../state/contexts'
import {Spinner} from '../Spinner'
import {Feilmelding} from '../Feilmelding'
import {useParams} from 'react-router-dom'
import {PersonDto} from '../../state/dto'

export const PersonData = () => {
    const {personId} = useParams<string>()
    const backend = useBackend()
    const {isLoading, isError, data, error} = useQuery<PersonDto>({
        queryKey: ['person', personId],
        queryFn: () => backend.personForPersonPseudoId(personId!),
        enabled: personId !== undefined,
    })
    if (personId === undefined) return null
    if (isLoading) return <div style={{display: "grid", placeContent: "center"}}><Spinner/></div>
    if (isError) return <Feilmelding feil={error}/>
    if (!data) return null
    return (
        <PersonContext.Provider value={data}>
            <PersonView/>
        </PersonContext.Provider>
    )
}
