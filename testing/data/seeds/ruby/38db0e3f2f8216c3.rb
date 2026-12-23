  def check_index(index)
    if 0x40000000 < index
        return -1
    end
    1
  end

  check_index 2
