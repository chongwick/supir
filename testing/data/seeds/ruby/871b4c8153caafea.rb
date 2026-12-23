begin
      deprecated = Warning[:deprecated]
      Warning[:deprecated] = false
      -> { :bad!.to_s.upcase! }.should_not complain
    ensure
      Warning[:deprecated] = deprecated
end
