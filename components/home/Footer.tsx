import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.name} aria-hidden="true">
        .psb
      </div>
      <p className={styles.about}>
        박수빈은 디자이너다. 2026년 8월부터 파이 인스티튜트 오브 디자인에서 배우며 인터뷰와 글, 책과
        이미지를 만들고 있다. 그 전에는 실내 건축을 전공하고, 편집 디자인과 UX/UI 디자인을 했다.
        아직 뭐가 될지 몰라서, 일단 만든 것을 여기에 남긴다.
      </p>
      <p className={styles.about} lang="en">
        Soobin Park is a designer. Since August 2026, she has been studying at Phi Institute of
        Design, making interviews, texts, books, and images. Before that, she studied interior
        architecture and worked in editorial and UX/UI design. Not sure yet what she will become,
        she leaves what she makes here for now.
      </p>
      {/* 바깥 링크. 한 줄씩 더한다. */}
      <ul className={styles.links}>
        <li>
          <a
            href="https://www.phi.design/news/interview-subin"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="interview, Phi Institute of Design의 박수빈 인터뷰, 새 탭에서 열림"
          >
            interview
          </a>
        </li>
      </ul>
      <div className={styles.blank} aria-hidden="true" />
      <div className={styles.blank} aria-hidden="true" />
    </footer>
  );
}
