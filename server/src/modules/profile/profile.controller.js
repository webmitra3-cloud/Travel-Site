import * as profileService from './profile.service.js'

export const getMyProfile = async (req, res, next) => {
  try {
    const profile = await profileService.getMyProfile(req.user.id)
    res.json(profile)
  } catch (error) {
    next(error)
  }
}

export const updateMyProfile = async (req, res, next) => {
  try {
    const user = await profileService.updateMyProfile(req.user.id, req.body)
    res.json({ user })
  } catch (error) {
    next(error)
  }
}
