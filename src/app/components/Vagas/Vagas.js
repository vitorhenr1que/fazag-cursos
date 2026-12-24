'use client'
import Link from "next/link"

import styles from './style.module.scss'
import { LiaWhatsapp } from "react-icons/lia"
import { api } from "../../services/api"
import { useEffect, useMemo, useState } from "react"

function RandomNumbers(){
    return Math.floor(Math.random() * 23)
}



export function Vagas({ course }){
    const courseCorrect = useMemo(() => course.replaceAll('-', '_'), [course])
    const [numberVencace, setNumberVecance] = useState(null)
    const [isLoadingVacancies, setIsLoadingVacancies] = useState(true)
    const vacanciesReady = !isLoadingVacancies && numberVencace !== null && numberVencace !== undefined

    useEffect(() => {
        let isMounted = true

        async function GetNumberVecance(){
            setIsLoadingVacancies(true)

            try {
                const response = await api.post('vagas/vagas', {course})
                const vacanciesByCourse = response.data?.getNumberVencace ?? {}
                let vacancies = vacanciesByCourse[courseCorrect]

                if(vacancies === false || vacancies === 0){
                    vacancies = RandomNumbers()

                    await api.post('vagas/alterar', {
                        course: {
                            [courseCorrect]: true,
                        },
                        value: {
                            [courseCorrect]: vacancies
                        }
                    })
                }

                if(isMounted){
                    setNumberVecance(vacancies)
                }
            } catch(e) {
                console.log(e.message)
            } finally {
                if(isMounted){
                    setIsLoadingVacancies(false)
                }
            }
       }

       GetNumberVecance()

       return () => {
            isMounted = false
       }
    }, [course, courseCorrect])

    async function handleButtonContact(){
        if(numberVencace === null || numberVencace === undefined){
            return
        }

        setTimeout(async () => {
            try {
                console.log('ENTROU NO TIME OUT')
                await api.post('vagas/alterar', {
                    course: {
                        [courseCorrect]: true,
                    },
                    value: {
                        [courseCorrect]: numberVencace - 1
                    }
                })
            } catch(e) {
                console.log(e.message)
            }
        }, 1000)

       
    }

   

    return(
        <>
        <Link target='_blank' href={'https://api.whatsapp.com/send?phone=5575981048077&text=Ol%C3%A1,%20gostaria%20de%20tirar%20algumas%20d%C3%BAvidas'} id='click_whatsapp' className={styles.inscrevaSeLink}>
                        
        <button className={styles.inscrevaSeButton} onClick={handleButtonContact}>
        <LiaWhatsapp className={styles.inscrevaSeButtonIcon} size={32}/>
            Entre em contato
        </button>
        </Link>
        <div className={styles.vacanciesStatus} aria-live="polite">
            {vacanciesReady ? (
                <span className={styles.vacanciesCount}>{numberVencace} vagas restantes</span>
            ) : (
                <span className={styles.vacanciesLoading}>
                    <span className={styles.loadingDot}></span>
                    Consultando vagas disponíveis
                </span>
            )}
        </div>
        
        
        </>
    )
}
