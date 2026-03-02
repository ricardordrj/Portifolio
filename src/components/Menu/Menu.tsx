import React, { useState } from "react";
import Link from "next/link";
import { FiMenu } from "react-icons/fi";
import { IoMdClose } from "react-icons/io";
import * as S from "./styles";

const Menu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <S.Wrapper isOpen={isOpen}>
      <div className="icon-container" onClick={toggleMenu} aria-label="Abrir menu">
        {isOpen ? <IoMdClose /> : <FiMenu />}
      </div>

      <nav className="menu-nav">
        <ul>
          <li>
            <Link href="/">
              <a onClick={toggleMenu}>Home</a>
            </Link>
          </li>
          <li>
            <Link href="/about">
              <a onClick={toggleMenu}>About</a>
            </Link>
          </li>
          <li>
            <Link href="/gallery">
              <a onClick={toggleMenu}>Gallery</a>
            </Link>
          </li>
        </ul>
      </nav>
    </S.Wrapper>
  );
};

export default Menu;
