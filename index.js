import Head from 'next/head'
import styles from '../styles/Home.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>CodePulse Blog</title>
      </Head>
      <main>
        <h1>Welcome to CodePulse Blog</h1>
        <p>Tech insights, tutorials, and dev stories to fuel your coding journey.</p>
      </main>
    </div>
  )
}
