def get_data():
    with open('name.txt') as f:
        names = f.read().split()
        return names

        # for i, name in enumerate(names):
        #     print(f"{i+1}.{name}")