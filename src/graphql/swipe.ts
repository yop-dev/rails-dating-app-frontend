import { gql } from 'graphql-tag'

// Types
export interface Match {
  id: string
  userOne: {
    id: string
    firstName: string
    lastName: string
    fullName: string
    age: number
    bio: string
    primaryPhotoUrl?: string
    photos: Array<{
      id: string
      url: string
      position: number
      isPrimary: boolean
    }>
  }
  userTwo: {
    id: string
    firstName: string
    lastName: string
    fullName: string
    age: number
    bio: string
    primaryPhotoUrl?: string
    photos: Array<{
      id: string
      url: string
      position: number
      isPrimary: boolean
    }>
  }
  createdAt: string
  updatedAt: string
}

export interface PotentialUser {
  id: string
  firstName: string
  lastName: string
  fullName: string
  age: number
  bio: string
  gender: string
  school?: string
  primaryPhotoUrl?: string
  photos: Array<{
    id: string
    url: string
    position: number
    isPrimary: boolean
  }>
}

export interface PotentialUsersResponse {
  potentialUsers: PotentialUser[]
}

export interface LikeUserResponse {
  likeUser: {
    match?: Match
    matchCreated: boolean
  }
}

export interface DislikeUserResponse {
  dislikeUser: {
    success: boolean
  }
}

export interface MatchesResponse {
  matches: Match[]
}

// Queries
export const POTENTIAL_USERS = gql`
  query PotentialUsers($limit: Int) {
    potentialUsers(limit: $limit) {
      id
      firstName
      lastName
      fullName
      age
      bio
      gender
      school
      primaryPhotoUrl
      photos {
        id
        url
        position
        isPrimary
      }
    }
  }
`

export const MATCHES = gql`
  query Matches($limit: Int, $offset: Int) {
    matches(limit: $limit, offset: $offset) {
      id
      userOne {
        id
        firstName
        lastName
        fullName
        age
        bio
        primaryPhotoUrl
        photos {
          id
          url
          position
          isPrimary
        }
      }
      userTwo {
        id
        firstName
        lastName
        fullName
        age
        bio
        primaryPhotoUrl
        photos {
          id
          url
          position
          isPrimary
        }
      }
      createdAt
      updatedAt
    }
  }
`

// Mutations
export const LIKE_USER = gql`
  mutation LikeUser($targetUserId: ID!) {
    likeUser(targetUserId: $targetUserId) {
      match {
        id
        userOne {
          id
          firstName
          lastName
          fullName
          age
          bio
          primaryPhotoUrl
          photos {
            id
            url
            position
            isPrimary
          }
        }
        userTwo {
          id
          firstName
          lastName
          fullName
          age
          bio
          primaryPhotoUrl
          photos {
            id
            url
            position
            isPrimary
          }
        }
        createdAt
        updatedAt
      }
      matchCreated
    }
  }
`

export const DISLIKE_USER = gql`
  mutation DislikeUser($targetUserId: ID!) {
    dislikeUser(targetUserId: $targetUserId) {
      success
    }
  }
`

export const UNMATCH_USER = gql`
  mutation UnmatchUser($targetUserId: ID!) {
    unmatchUser(targetUserId: $targetUserId) {
      success
    }
  }
`

// Debug query to check current user's likes
export const DEBUG_CURRENT_USER = gql`
  query DebugCurrentUser {
    currentUser {
      id
      firstName
      lastName
      email
    }
  }
`
