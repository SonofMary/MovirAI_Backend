const axios = require("axios")

const getMovieDetail = async (req, res) => {

    try {
         const {prompt} = req.body

    const recommended = await recommendationAI(prompt)
    console.log("recommended", recommended)
    // const mapped = await mapMovies(recommended)

    return res.status(200).json({
        recommended,
        // mapped
    })
        
    } catch (error) {
        return res.status(500).json({
            message: error
        })
        
    }
   


}

async function recommendationAI(prompt) {

     console.log("OpenRouter KEY:", process.env.OPENROUTER_API_KEY);
  console.log("OMDB KEY:", process.env.OMDB_API_KEY);
const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
    "HTTP-Referer": "<YOUR_SITE_URL>", // Optional. Site URL for rankings on openrouter.ai.
    "X-Title": "<YOUR_SITE_NAME>", // Optional. Site title for rankings on openrouter.ai.
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    "model": "x-ai/grok-4.1-fast",
    "messages": [
        {
            "role": "system",
            "content": "You are a smart ai assistant that returns an array of movies that best matches the description based on a users prompt or at least suggest a movie closest to it as long as it is a real word and reasonable sentence. The response shound be an array like this [`movie name`, `movie name`] depending on the number you can generate, if you can only find one, return just one movie still inside the array format shown. Don't add date of movie to the text, just the name of the movie"
        },
      {
        "role": "user",
        "content": `The prompt : ${prompt} suggest the movie or movies`
      }
    ]
  })
});

if(!response.ok) {
    const error = await response.json()
    console.log(error)
}

const data = await response.json()

const rawData = data.choices[0].message.content.trim()
const cleaned = rawData.replace(/'/g, '"')
const parsedArray = JSON.parse(cleaned)
console.log(parsedArray)
return parsedArray
}

async function movieDetail(movieTitle) {

    try {
         const response = await axios.get(`https://www.omdbapi.com/?&apikey=${process.env.OMDB_API_KEY}&t=${movieTitle}`)

    console.log(response.data)
    return response.data
        
    } catch (error) {
        return error
        
    }

   

}

async function mapMovies(movieData) {

    const mapDetailedMovies = Promise.all(movieData.map((movie) => movieDetail(movie))) 

    return mapDetailedMovies
    
}


const getMovieTrailer = async(req, res) => {

  const {movie} = req.body
  
    const url = `https://api.kinocheck.com/${movie.Type === "movie" ? "movies" : "shows"}?imdb_id=${movie.imdbID}`;
const apiKey = process.env.KINOCHECK_API_KEY;

await fetch(url, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-Api-Key': apiKey,
        'X-Api-Host': 'api.kinocheck.com'
    }
})
.then(response => {
    if (!response.ok) {
        throw new Error(`Network response was not ok ${response.statusText}`);
    }
    return response.json();
})
.then(data => {
    console.log('Success:', data);
    return res.status(200).json({
      data
    })

})
.catch(error => {
    console.error('There was a problem with the fetch operation:', error);
});
  
}
module.exports = {getMovieDetail, getMovieTrailer} 