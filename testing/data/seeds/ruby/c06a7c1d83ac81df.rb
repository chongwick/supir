    small_embed = []
    4.times { GC.start } # age small_embed
    large_embed = [1, 2, 3, 4, 5, Array.new] # new young object
    small_embed.replace(large_embed) # adds old to young reference
    GC.verify_internal_consistency
