  g = "abc".enum_for(:scan, /./)
  loop { g.next }
