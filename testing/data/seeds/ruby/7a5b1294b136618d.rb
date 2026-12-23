    s = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
    r = "M86%A86%A86%A86%A86%A86%A86%A86%A86%A86%A86%A86%A86%A86%A86%A\n%86%A86$`\n"
    [ [[s], "u", r],
      [[s], "u*", r],
      [[s], "u0", r],
      [[s], "u1", r],
      [[s], "u2", r],
    ].should be_computed_by(:pack)
