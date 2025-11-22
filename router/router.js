const express = require("express")
const { getMovieDetail, getMovieTrailer } = require("../controller/movieFunctions")

const Router = express.Router()

Router.route("/movie").post(getMovieDetail)
Router.route("/trailer").post(getMovieTrailer)

module.exports = Router