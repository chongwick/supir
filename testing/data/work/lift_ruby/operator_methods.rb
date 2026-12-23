class Box
    def +(v4 = "+")
        return v4
    end
    def [](v8 = "[]")
        return v8
    end
    def -@(v12 = "-@")
        return v12
    end
    def ==(v16 = "==")
        return v16
    end
    def !(v20 = "!")
        return v20
    end
    def <=>(v24 = "<=>")
        return v24
    end
    def value=(v28 = "value=")
        return v28
    end
    def full?(v32 = "full?")
        return v32
    end
end
v34 = Box.new()
v36 = v34.+(4)
puts(v36)
v39 = v34.[](4)
puts(v39)
v42 = v34.==(4)
puts(v42)
v45 = v34.<=>(4)
puts(v45)
v48 = (v34.value = 4)
puts(v48)
v50 = v34.-@()
puts(v50)
v52 = v34.!()
puts(v52)
v54 = v34.full?()
puts(v54)
