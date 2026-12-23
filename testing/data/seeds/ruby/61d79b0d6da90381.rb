        -> {
          Marshal.load("\004\be:\nMethse:\016MethsMore/\n[a-z]\000")
        }.should.raise(FrozenError)
