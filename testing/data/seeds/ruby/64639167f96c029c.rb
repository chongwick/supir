  def test
    while true
      return
    end
  ensure
    puts("ENSURE")
  end
  test
