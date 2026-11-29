import styles from './ProjectBox.module.css'

import { useState, useEffect, useRef } from 'react'

import GITHUB_ICON from '../../assets/images/github.svg'

interface ProjectType {
    banner: string,
    name: string,
    desc: string,
    github: string,
    website: string,
    stack: string[],
    objetive: string,
    process: number,
    status: string
}

interface ProjectBoxProp {
    project: ProjectType
}

export default function ProjectBox({ project }: ProjectBoxProp) {

    const divRef = useRef(null);

    const [speed, SetSpeed] = useState<number>(project.process)

    useEffect(() => {
        const el = divRef.current;
        if (!el) return;

        const animation = el.animate([
            { transform: `rotate(0deg)` },
            { transform: `rotate(360deg)` },
        ],
        {
            duration: speed,
            iterations: Infinity
        })

        return () => animation.cancel()

    }, [])

    return (
        <div className={styles.pb_main} onClick={() => window.open(project.website)}>
            <p id='status_project'>{project.status}</p>
            <div className={styles.banner_box}>
                <img src={project.banner} alt="banner" />
            </div>
            <div className={styles.stack_list}>
                {project.stack.map((stack, idx) => (
                    <p key={idx+stack}>{stack}</p>
                ))}
            </div>
            <div className={styles.info}>
                <h2>{project.name}</h2>
                <p id='desc'>{project.desc}</p>
            </div>
            <div className={styles.links}>
                <div
                    ref={divRef}
                    style={{
                        opacity: project.status == "GhostTown" ? "0.5" : "1",
                        borderColor: project.status == "GhostTown" ? "rgb(111, 111, 111)" : "rgb(82, 255, 82)"
                    }} 
                    className={styles.process_work}>-</div>
                <div className={styles.icon_btn} onClick={() => window.open(project.github)}>
                    <img src={GITHUB_ICON} alt="github-icon" />
                </div>
            </div>
        </div>
    )
}