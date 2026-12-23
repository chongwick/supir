  pr = Ractor.shareable_proc { 1 }
  t = Time.at(0)
  a = [1]
  o = Ractor.make_shareable([t, Set[a], pr, Ractor.current, ["3"]], copy: true)
  [Ractor.shareable?(o), o[0].equal?(t), t.frozen?, o[2].equal?(pr), o[3].equal?(Ractor.current), o[1].include?([1]) && !a.frozen?]
