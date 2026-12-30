def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
v5 = nil
def gen_15(*)
    v17 = nil
    v19 = nil
    v22 = nil
end
class Base_27
    def initialize(*)
    end
end
v1 = "b"
sw_2 = case v1
when (v5 = "a") then 0
else 1
end
while true
    if sw_2 <= 0
        v23 = gen_15()
        for v25 in __values(v23)
            break
            v54 = Base_27.hello()
            puts(v54)
        end
        puts(false)
        break
        puts(v5)
    end
    if sw_2 <= 1
        puts("none")
        break
    end
    break
end
