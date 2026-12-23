  def implicit(hash)
    hash.keys
  end

  5.times.map { implicit(key: :value) }.uniq
