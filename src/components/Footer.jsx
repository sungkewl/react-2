import React from 'react'

const Footer = () => {
  return (
    <section id= 'footer' role='contentinfo'>
      <div className="footer_inner">
        <div className="footer_text">
          <span>Hwnag Eric</span>
          <span>padosori0221@gmail.com</span>
        </div>
        <div className="footer_infor">
          <div className="left">
            <div className="title">
              <a href="/">sign up</a>
            </div>
            <p className='desc'>회원가입을 하시면 댓글과 게시판 기능을 사용할 수 있어요.</p>
          </div>
          <div className="right">
            <h3>social</h3>
            <ul>
              <li>
                <a href="/">The first portfolio</a>
                <em>클릭하시면 1차 포트폴리오로 이동할 수 있습니다.</em>
              </li>
              <li>
                <a href="/">The second portfolio</a>
                <em>클릭하시면 1차 포트폴리오로 이동할 수 있습니다.</em>
              </li>
              <li>
                <a href="/">The first team - portfolio</a>
                <em>클릭하시면 1차 team 포트폴리오로 이동할 수 있습니다.</em>
              </li>
              <li>
                <a href="/">The second team-portfolio</a>
                <em>클릭하시면 2차 team 포트폴리오로 이동할 수 있습니다.</em>
              </li>
              <li>
                <a href="/">Git Hub</a>
                <em>클릭하시면 GitHub로 이동하여 다운로드받을 수 있습니다.</em>
              </li>
              <li>
                <a href="/">GSAP</a>
                <em>클릭하시면 GSAP로 이동할 수 있습니다.</em>
              </li>
              <li>
                <a href="/">React</a>
                <em>클릭하시면 web page로 이동할 수 있습니다.</em>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer_bottom">
          &copy; padosori0221<br />
          이 사이트는 포트폴리오로써 상업용으로 사용되지 않습니다.
          <br />
          참조사이트 기입해주세요.
        </div>
      </div>
    </section>
  )
}

export default Footer