      id = nil.object_id
      -> {
        ObjectSpace._id2ref(id)
      }.should complain(/warning: ObjectSpace\._id2ref is deprecated/)
