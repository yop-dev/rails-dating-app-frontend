import { gql } from 'graphql-tag'

// Import Upload scalar type for file uploads
declare global {
  type Upload = File
}

// Types
export interface User {
  id: string
  firstName: string
  lastName: string
  fullName: string
  email: string
  mobileNumber: string
  birthdate: string
  age: number
  bio: string
  gender: string
  sexualOrientation: string
  genderInterest: string
  country?: string
  state?: string
  city?: string
  school?: string
  primaryPhotoUrl?: string
  photos: Photo[]
  role: string
  createdAt: string
  updatedAt: string
}

export interface Photo {
  id: string
  url: string
  position: number
  isPrimary: boolean
}

export interface LoginResponse {
  loginUser: {
    user: User
    token: string
  }
}

export interface RegisterResponse {
  registerUser: {
    user: User
  }
}

export interface CurrentUserResponse {
  currentUser: User
}

// Login Mutation
export const LOGIN_USER = gql`
  mutation LoginUser($email: String!, $password: String!) {
    loginUser(email: $email, password: $password) {
      user {
        id
        firstName
        lastName
        fullName
        email
        age
        bio
        gender
        genderInterest
        primaryPhotoUrl
        role
      }
      token
    }
  }
`

// Register Mutation
export const REGISTER_USER = gql`
  mutation RegisterUser(
    $firstName: String!
    $lastName: String!
    $email: String!
    $mobileNumber: String!
    $password: String!
    $birthdate: ISO8601Date!
    $gender: String!
    $sexualOrientation: String!
    $genderInterest: String!
    $bio: String!
    $country: String
    $state: String
    $city: String
    $school: String
    $photos: [Upload!]!
  ) {
    registerUser(
      firstName: $firstName
      lastName: $lastName
      email: $email
      mobileNumber: $mobileNumber
      password: $password
      birthdate: $birthdate
      gender: $gender
      sexualOrientation: $sexualOrientation
      genderInterest: $genderInterest
      bio: $bio
      country: $country
      state: $state
      city: $city
      school: $school
      photos: $photos
    ) {
      user {
        id
        firstName
        lastName
        email
        fullName
        age
        bio
        gender
        genderInterest
        primaryPhotoUrl
      }
    }
  }
`

// Current User Query
export const CURRENT_USER = gql`
  query CurrentUser {
    currentUser {
      id
      firstName
      lastName
      fullName
      email
      mobileNumber
      birthdate
      age
      bio
      gender
      sexualOrientation
      genderInterest
      country
      state
      city
      school
      primaryPhotoUrl
      photos {
        id
        url
        position
        isPrimary
      }
      role
      createdAt
      updatedAt
    }
  }
`