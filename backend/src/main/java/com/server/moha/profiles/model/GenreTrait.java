package com.server.moha.profiles.model;

import lombok.Getter;

@Getter
public enum GenreTrait {
    ACTION_ADVENTURE("액션/모험"),
    FANTASY_SF("판타지/SF"),
    DRAMA("드라마"),
    COMEDY_FAMILY("코미디/가족"),
    THRILLER("스릴러"),
    ROMANCE("로맨스"),
    DOCUMENTARY("다큐멘터리");

    private final String displayName;

    GenreTrait(String displayName) {
        this.displayName = displayName;
    }
}