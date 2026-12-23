    movie = Data.define("title", :year, "genre")
    movie.members.should == [:title, :year, :genre]
