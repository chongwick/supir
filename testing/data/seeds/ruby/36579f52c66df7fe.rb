  def instrument(&block)
    tap { block&.call(1) }
  end

  Ractor.new do
    1_000.times { instrument { it + 1 } }
    :ok
  end.value
