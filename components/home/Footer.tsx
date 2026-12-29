import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.name} aria-hidden="true">
        <span>朴</span>
        <span>琇</span>
        <span>彬</span>
      </div>
      <p className={styles.about}>
        박수빈은 디자이너다. 2026년 8월부터 파이 인스티튜트 오브 디자인에서 학습하고 있다. 실내
        건축을 전공했고, 편집 디자인을 거쳐 UX/UI 디자인을 한다. 인터뷰를 하고, 글을 쓰고, 책과
        이미지를 만든다. 아직 뭐가 될지는 몰라서, 일단 만든 것을 이곳에 남긴다.
      </p>
      <p className={styles.about} lang="en">
        Soobin Park is a designer studying at Phi Institute of Design since August 2026. She majored
        in interior architecture and moved through editorial design to UX/UI. She interviews,
        writes, and makes books and images. Not sure yet what she will become, she leaves what she
        makes here for now.
      </p>
      {/* 연락처 자리 */}
      <div className={styles.contact} />
    </footer>
  );
}
