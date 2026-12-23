begin
    $: << "foo"
    $:.should.include?("foo")
  ensure
    $:.delete("foo")
end
